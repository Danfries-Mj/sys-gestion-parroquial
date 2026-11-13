const ErrorNegocio = require('../../../domain/errors/error-negocio');
const { SACRAMENTO_DEPENDIENTE } = require('../../../domain/rules/sacramentos');

class EmitirCertificado {
    constructor(
        certificadoRepository,
        usuarioRepository,
        personaRepository,
        inscritoCatequesisRepository,
        actualizarInscritoCatequesis,
        generadorPdf,
        crearNotificacion
    ) {
        this.certificadoRepository = certificadoRepository;
        this.usuarioRepository = usuarioRepository;
        this.personaRepository = personaRepository;
        this.inscritoCatequesisRepository = inscritoCatequesisRepository;
        this.actualizarInscritoCatequesis = actualizarInscritoCatequesis;
        this.generadorPdf = generadorPdf;
        this.crearNotificacion = crearNotificacion;
    }

    async execute(id, datos, idSacerdote) {
        const actual = await this.certificadoRepository.buscarPorId(id);

        if (actual && actual.fechaSolicitud) {
            const fechaSolicitud = new Date(actual.fechaSolicitud);
            fechaSolicitud.setHours(0, 0, 0, 0);
            if (new Date(datos.fechaEmision + 'T00:00:00') < fechaSolicitud) {
                throw new ErrorNegocio('La fecha de emisión no puede ser anterior a la fecha de solicitud');
            }
        }

        const archivo = datos.archivoUrl ?
            { archivoUrl: datos.archivoUrl, archivoNombre: datos.archivoNombre, mimeType: datos.mimeType } :
            await this.generarPdf(id, actual, datos.fechaEmision, idSacerdote);

        if (!archivo) {
            return null;
        }

        const certificado = await this.certificadoRepository.emitir(id, { fechaEmision: datos.fechaEmision, ...archivo });
        if (!certificado) {
            return null;
        }

        // Solo se notifica dentro del sistema si la persona tiene cuenta de usuario.
        const usuario = await this.usuarioRepository.buscarPorPersona(certificado.idPersona);
        if (usuario) {
            await this.crearNotificacion(
                usuario.idUsuario,
                'Certificado emitido',
                `Tu certificado de ${certificado.tipo} fue validado y emitido por el sacerdote. Ya puedes descargarlo.`
            );
        }

        await this.activarInscritoPendiente(certificado);

        return certificado;
    }

    /**
     * Sin archivo adjunto se genera el PDF con el diseño oficial de la parroquia, firmado
     * con el nombre del sacerdote que emite.
     */
    async generarPdf(id, certificado, fechaEmision, idSacerdote) {
        const sacerdote = await this.usuarioRepository.buscarPorId(idSacerdote);
        if (!certificado) return null;

        const nombreCompleto = `${certificado.solicitanteNombres ?? ''} ${certificado.solicitanteApellidos ?? ''}`.trim();
        const archivoUrl = await this.generadorPdf.generar({
            tipo: certificado.tipo,
            nombreCompleto: nombreCompleto || 'Sin nombre registrado',
            capillaNombre: certificado.capillaNombre ?? 'la parroquia',
            fechaEmision,
            parrocoNombre: (sacerdote ? `${sacerdote.nombres} ${sacerdote.apellidos}` : undefined) ?? 'Sacerdote'
        });

        return {
            archivoUrl,
            archivoNombre: `certificado-${certificado.tipo.toLowerCase().replace(/\s+/g, '-')}-${id}.pdf`,
            mimeType: 'application/pdf'
        };
    }

    /**
     * Si la persona quedó inscrita como Pendiente en el nivel de catequesis que dependía
     * de este certificado, ahora pasa a Activo (con su historial, en la misma transacción).
     */
    async activarInscritoPendiente(certificado) {
        const nivelDependiente = SACRAMENTO_DEPENDIENTE[certificado.tipo];
        if (!nivelDependiente) return;

        const persona = await this.personaRepository.buscarPorId(certificado.idPersona);
        const inscrito = persona ?
            await this.inscritoCatequesisRepository.buscarPendientePorCedula(persona.cedula, nivelDependiente) :
            null;
        if (!inscrito) return;

        await this.actualizarInscritoCatequesis.execute(inscrito.idInscrito, {
            idCatequista: inscrito.idCatequista,
            estado: 'Activo',
            nota: 'Certificado prerrequisito validado por el Sacerdote'
        });

        if (inscrito.idCatequista) {
            await this.crearNotificacion(
                inscrito.idCatequista,
                'Inscrito activado',
                `El certificado de ${certificado.tipo} de ${inscrito.nombres} fue validado: su inscripción a ${inscrito.nivel} ya está Activa.`
            );
        }
    }
}

module.exports = EmitirCertificado;

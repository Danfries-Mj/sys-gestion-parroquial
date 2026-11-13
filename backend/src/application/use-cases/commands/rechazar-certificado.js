const ErrorNegocio = require('../../../domain/errors/error-negocio');
const { SACRAMENTO_DEPENDIENTE } = require('../../../domain/rules/sacramentos');

class RechazarCertificado {
    constructor(
        certificadoRepository,
        usuarioRepository,
        personaRepository,
        solicitudSacramentoRepository,
        inscritoCatequesisRepository,
        eliminarInscritoCatequesis,
        crearNotificacion
    ) {
        this.certificadoRepository = certificadoRepository;
        this.usuarioRepository = usuarioRepository;
        this.personaRepository = personaRepository;
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
        this.inscritoCatequesisRepository = inscritoCatequesisRepository;
        this.eliminarInscritoCatequesis = eliminarInscritoCatequesis;
        this.crearNotificacion = crearNotificacion;
    }

    async execute(id) {
        const actual = await this.certificadoRepository.buscarPorId(id);
        if (!actual) return null;

        if (actual.estaEmitido()) {
            throw new ErrorNegocio('No se puede rechazar un certificado que ya fue emitido.');
        }

        const certificado = await this.certificadoRepository.rechazar(id);
        if (!certificado) return null;

        const usuario = await this.usuarioRepository.buscarPorPersona(certificado.idPersona);
        if (usuario) {
            await this.crearNotificacion(
                usuario.idUsuario,
                'Certificado rechazado',
                `Tu certificado de ${certificado.tipo} fue rechazado por el sacerdote. Revísalo y vuelve a subirlo.`
            );
        }

        const sacramentoDependiente = SACRAMENTO_DEPENDIENTE[certificado.tipo];
        if (sacramentoDependiente) {
            await this.rechazarSolicitudDependiente(certificado, sacramentoDependiente);
            await this.eliminarInscritoDependiente(certificado, sacramentoDependiente);
        }

        return certificado;
    }

    /** La solicitud que esperaba este certificado ya no puede aprobarse: se rechaza. */
    async rechazarSolicitudDependiente(certificado, sacramento) {
        const solicitud = await this.solicitudSacramentoRepository.buscarPendientePorBeneficiario(certificado.idPersona, sacramento);
        if (!solicitud) return;

        await this.solicitudSacramentoRepository.rechazar(solicitud.idSolicitud);
        await this.crearNotificacion(
            solicitud.idUsuario,
            `Solicitud de ${solicitud.sacramento} rechazada`,
            `Tu solicitud de ${solicitud.sacramento} fue rechazada porque el certificado de ${certificado.tipo} no fue validado. Acércate a la parroquia para gestionar tu comprobante de pago.`
        );
    }

    /** El inscrito Pendiente que esperaba este certificado nunca podrá activarse: se elimina. */
    async eliminarInscritoDependiente(certificado, nivel) {
        const persona = await this.personaRepository.buscarPorId(certificado.idPersona);
        const inscrito = persona ?
            await this.inscritoCatequesisRepository.buscarPendientePorCedula(persona.cedula, nivel) :
            null;
        if (!inscrito) return;

        await this.eliminarInscritoCatequesis.execute(inscrito.idInscrito);
        if (inscrito.idCatequista) {
            await this.crearNotificacion(
                inscrito.idCatequista,
                'Inscrito eliminado',
                `El certificado de ${certificado.tipo} de ${inscrito.nombres} fue rechazado: su inscripción pendiente a ${inscrito.nivel} fue eliminada. Corrige el certificado y vuelve a registrarla.`
            );
        }
    }
}

module.exports = RechazarCertificado;

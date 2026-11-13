const ErrorNegocio = require('../../../domain/errors/error-negocio');
const SolicitudSacramentoSpecification = require('../../../domain/specifications/solicitud-sacramento-specification');

const aIso = (fecha) => (fecha instanceof Date ? fecha.toISOString() : String(fecha)).slice(0, 10);

class AsignarSolicitudSacramento {
    constructor(solicitudSacramentoRepository, documentoRepository, crearNotificacion) {
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
        this.documentoRepository = documentoRepository;
        this.crearNotificacion = crearNotificacion;
    }

    async execute(id, datos) {
        const actual = await this.solicitudSacramentoRepository.buscarPorId(id);

        // Solo un bautizo por fecha.
        if (actual?.sacramento === 'Bautizo') {
            const atendidos = await this.solicitudSacramentoRepository.buscar(
                new SolicitudSacramentoSpecification({ sacramento: 'Bautizo', estado: 'Atendida' })
            );
            const yaHayBautizo = atendidos.some((s) =>
                s.idSolicitud !== id && s.fechaAsignada && aIso(s.fechaAsignada) === datos.fechaAsignada
            );
            if (yaHayBautizo) {
                throw new ErrorNegocio('Ya hay un bautizo agendado para esa fecha. Elige otra fecha.');
            }
        }

        const solicitud = await this.solicitudSacramentoRepository.asignar(id, datos);
        if (!solicitud) {
            return null;
        }

        if (solicitud.idDocumento) {
            await this.renombrarComprobante(id, solicitud);
        }

        await this.crearNotificacion(
            solicitud.idUsuario,
            `Solicitud de ${solicitud.sacramento} atendida`,
            `Se te asignó fecha: ${datos.fechaAsignada}.`
        );

        return solicitud;
    }

    /** El comprobante se renombra con el sacramento y el nombre del beneficiario (o del solicitante). */
    async renombrarComprobante(id, solicitud) {
        const completa = await this.solicitudSacramentoRepository.buscarPorId(id);
        const beneficiario = completa?.beneficiarios?.[0];
        const persona = beneficiario ?
            `${beneficiario.nombres} ${beneficiario.apellidos}` :
            `${completa?.solicitanteNombres ?? ''} ${completa?.solicitanteApellidos ?? ''}`.trim();
        const nombreArchivo = `${solicitud.sacramento}-${(persona.trim() || 'Sin_nombre').replace(/\s+/g, '_')}`;
        await this.documentoRepository.actualizarNombre(solicitud.idDocumento, nombreArchivo);
    }
}

module.exports = AsignarSolicitudSacramento;

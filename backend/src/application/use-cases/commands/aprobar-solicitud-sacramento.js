const ErrorNegocio = require('../../../domain/errors/error-negocio');
const { PRERREQUISITO_SOLICITUD } = require('../../../domain/rules/sacramentos');

class AprobarSolicitudSacramento {
    constructor(solicitudSacramentoRepository, certificadoRepository, crearNotificacion) {
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
        this.certificadoRepository = certificadoRepository;
        this.crearNotificacion = crearNotificacion;
    }

    /**
     * El Catequista solo valida el comprobante de pago; no se aprueba si el certificado
     * prerrequisito del beneficiario todavía no está Emitido (lo valida el Sacerdote).
     */
    async execute(id) {
        const actual = await this.solicitudSacramentoRepository.buscarPorId(id);
        if (!actual) {
            return null;
        }

        const prerequisito = PRERREQUISITO_SOLICITUD[actual.sacramento];
        if (prerequisito) {
            const idPersona = actual.beneficiarios?.[0]?.idPersona;
            const emitido = idPersona ? await this.certificadoRepository.buscarEmitido(idPersona, prerequisito) : null;
            if (!emitido) {
                throw new ErrorNegocio(`No se puede aprobar: el certificado de ${prerequisito} todavía no ha sido validado por el Sacerdote.`);
            }
        }

        const solicitud = await this.solicitudSacramentoRepository.aprobar(id);
        if (!solicitud) {
            return null;
        }

        await this.crearNotificacion(
            solicitud.idUsuario,
            `Solicitud de ${solicitud.sacramento} aprobada`,
            `Tu solicitud de ${solicitud.sacramento} fue aprobada. El catequista se pondrá en contacto para la inscripción.`
        );

        return solicitud;
    }
}

module.exports = AprobarSolicitudSacramento;

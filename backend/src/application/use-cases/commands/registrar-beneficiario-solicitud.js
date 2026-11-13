const ErrorNegocio = require('../../../domain/errors/error-negocio');
const { TIPO_CERTIFICADO_POR_SACRAMENTO } = require('../../../domain/rules/sacramentos');

class RegistrarBeneficiarioSolicitud {
    constructor(beneficiarioSolicitudRepository, solicitudSacramentoRepository, certificadoRepository) {
        this.beneficiarioSolicitudRepository = beneficiarioSolicitudRepository;
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
        this.certificadoRepository = certificadoRepository;
    }

    async execute(datos) {
        const solicitud = datos.cedula || datos.idPersona ?
            await this.solicitudSacramentoRepository.buscarPorId(datos.idSolicitud) :
            null;

        // Una cédula con una solicitud 'Atendida' vigente del mismo sacramento no puede tener otra.
        if (datos.cedula && solicitud) {
            const yaAtendida = await this.solicitudSacramentoRepository.existeAtendidaPorCedula(datos.cedula, solicitud.sacramento);
            if (yaAtendida) {
                throw new ErrorNegocio(`Ya existe una solicitud de ${solicitud.sacramento} aceptada para la cédula ${datos.cedula}. No se puede enviar otra mientras siga vigente.`);
            }
        }

        // Tampoco si el beneficiario ya tiene el certificado de ese sacramento emitido.
        if (datos.idPersona && solicitud) {
            const tipoCertificado = TIPO_CERTIFICADO_POR_SACRAMENTO[solicitud.sacramento];
            if (tipoCertificado) {
                const yaEmitido = await this.certificadoRepository.buscarEmitido(datos.idPersona, tipoCertificado);
                if (yaEmitido) {
                    throw new ErrorNegocio(`Esta persona ya tiene el certificado de ${tipoCertificado} emitido. No se puede volver a solicitar este sacramento para ella.`);
                }
            }
        }

        return this.beneficiarioSolicitudRepository.crear({
            idSolicitud: datos.idSolicitud,
            rolBeneficiario: datos.rolBeneficiario,
            nombres: datos.nombres,
            apellidos: datos.apellidos,
            cedula: datos.cedula,
            idPersona: datos.idPersona
        });
    }
}

module.exports = RegistrarBeneficiarioSolicitud;

const ErrorNegocio = require('../../../domain/errors/error-negocio');
const {
    validarSacramento,
    PRERREQUISITO_SOLICITUD,
    TIPO_CERTIFICADO_POR_SACRAMENTO
} = require('../../../domain/rules/sacramentos');

class RegistrarSolicitudSacramento {
    constructor(solicitudSacramentoRepository, usuarioRepository, certificadoRepository) {
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
        this.usuarioRepository = usuarioRepository;
        this.certificadoRepository = certificadoRepository;
    }

    async execute(datos) {
        validarSacramento(datos.sacramento);

        // Solo se valida cuando el solicitante pide el sacramento para sí mismo
        // (modalidad 'Propia'): para un tercero, el beneficiario todavía no existe en
        // este punto y la validación la hace el frontend contra la cédula del tercero.
        if (datos.modalidad === 'Propia') {
            await this.validarSolicitante(datos);
        }

        return this.solicitudSacramentoRepository.crearConBeneficiarios({
            idUsuario: datos.idUsuario,
            sacramento: datos.sacramento,
            modalidad: datos.modalidad,
            idCapilla: datos.idCapilla,
            idDocumento: datos.idDocumento
        }, datos.beneficiarios || []);
    }

    async validarSolicitante(datos) {
        // certificados.id_persona referencia a persona, no a usuarios.
        const solicitante = await this.usuarioRepository.buscarPorId(datos.idUsuario);
        const idPersona = solicitante?.idPersona;

        const prerequisito = PRERREQUISITO_SOLICITUD[datos.sacramento];
        if (prerequisito) {
            const emitido = idPersona ? await this.certificadoRepository.buscarEmitido(idPersona, prerequisito) : null;
            if (!emitido) {
                throw new ErrorNegocio(`No cumple con el prerrequisito. Necesita el certificado de ${prerequisito} emitido.`);
            }
        }

        // No se vuelve a pedir un sacramento que la persona ya recibió.
        const tipoCertificado = TIPO_CERTIFICADO_POR_SACRAMENTO[datos.sacramento];
        if (tipoCertificado && idPersona) {
            const yaEmitido = await this.certificadoRepository.buscarEmitido(idPersona, tipoCertificado);
            if (yaEmitido) {
                throw new ErrorNegocio(`Ya tienes el certificado de ${tipoCertificado} emitido. No puedes volver a solicitar este sacramento.`);
            }
        }
    }
}

module.exports = RegistrarSolicitudSacramento;

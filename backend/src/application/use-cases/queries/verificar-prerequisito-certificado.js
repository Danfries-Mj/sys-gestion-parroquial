const { validarTipoCertificado } = require('../../../domain/rules/sacramentos');

class VerificarPrerequisitoCertificado {
    constructor(certificadoRepository) {
        this.certificadoRepository = certificadoRepository;
    }

    /**
     * Indica si la persona tiene Emitido un certificado de ese tipo exacto. Solo expone
     * un booleano y la fecha de emisión (nunca el archivo), porque un Laico puede
     * consultar el prerrequisito de un tercero que está inscribiendo.
     */
    async execute(idPersona, tipo) {
        validarTipoCertificado(tipo);

        const certificado = await this.certificadoRepository.buscarEmitido(idPersona, tipo);
        return {
            cumple: Boolean(certificado),
            fecha_emision: certificado ? certificado.fechaEmision : null
        };
    }
}

module.exports = VerificarPrerequisitoCertificado;

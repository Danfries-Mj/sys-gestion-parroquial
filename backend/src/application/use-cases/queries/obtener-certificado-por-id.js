class ObtenerCertificadoPorId {
    constructor(certificadoRepository) {
        this.certificadoRepository = certificadoRepository;
    }

    execute(id) {
        return this.certificadoRepository.buscarPorId(id);
    }
}

module.exports = ObtenerCertificadoPorId;

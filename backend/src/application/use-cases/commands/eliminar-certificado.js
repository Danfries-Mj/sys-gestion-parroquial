class EliminarCertificado {
    constructor(certificadoRepository) {
        this.certificadoRepository = certificadoRepository;
    }

    execute(id) {
        return this.certificadoRepository.eliminar(id);
    }
}

module.exports = EliminarCertificado;

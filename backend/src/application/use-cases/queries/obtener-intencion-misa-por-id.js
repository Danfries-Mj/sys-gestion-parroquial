class ObtenerIntencionMisaPorId {
    constructor(intencionMisaRepository) {
        this.intencionMisaRepository = intencionMisaRepository;
    }

    execute(id) {
        return this.intencionMisaRepository.buscarPorId(id);
    }
}

module.exports = ObtenerIntencionMisaPorId;

class ObtenerCierreMesPorId {
    constructor(cierreMesRepository) {
        this.cierreMesRepository = cierreMesRepository;
    }

    execute(id) {
        return this.cierreMesRepository.buscarPorId(id);
    }
}

module.exports = ObtenerCierreMesPorId;

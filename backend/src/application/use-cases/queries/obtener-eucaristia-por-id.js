class ObtenerEucaristiaPorId {
    constructor(eucaristiaRepository) {
        this.eucaristiaRepository = eucaristiaRepository;
    }

    execute(id) {
        return this.eucaristiaRepository.buscarPorId(id);
    }
}

module.exports = ObtenerEucaristiaPorId;

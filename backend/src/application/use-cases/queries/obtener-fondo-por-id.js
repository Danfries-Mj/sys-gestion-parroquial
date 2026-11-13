class ObtenerFondoPorId {
    constructor(fondoRepository) {
        this.fondoRepository = fondoRepository;
    }

    execute(id) {
        return this.fondoRepository.buscarPorId(id);
    }
}

module.exports = ObtenerFondoPorId;

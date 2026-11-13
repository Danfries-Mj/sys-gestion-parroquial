class ObtenerEventoPorId {
    constructor(eventoRepository) {
        this.eventoRepository = eventoRepository;
    }

    execute(id) {
        return this.eventoRepository.buscarPorId(id);
    }
}

module.exports = ObtenerEventoPorId;

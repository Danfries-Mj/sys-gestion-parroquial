class ObtenerHistorialInscritoPorId {
    constructor(historialInscritoRepository) {
        this.historialInscritoRepository = historialInscritoRepository;
    }

    execute(id) {
        return this.historialInscritoRepository.buscarPorId(id);
    }
}

module.exports = ObtenerHistorialInscritoPorId;

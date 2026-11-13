class ListarHistorialInscrito {
    constructor(historialInscritoRepository) {
        this.historialInscritoRepository = historialInscritoRepository;
    }

    execute(idInscrito) {
        return this.historialInscritoRepository.listarPorInscrito(idInscrito);
    }
}

module.exports = ListarHistorialInscrito;

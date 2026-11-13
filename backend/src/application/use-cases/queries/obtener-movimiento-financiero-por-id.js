class ObtenerMovimientoFinancieroPorId {
    constructor(movimientoFinancieroRepository) {
        this.movimientoFinancieroRepository = movimientoFinancieroRepository;
    }

    execute(id) {
        return this.movimientoFinancieroRepository.buscarPorId(id);
    }
}

module.exports = ObtenerMovimientoFinancieroPorId;

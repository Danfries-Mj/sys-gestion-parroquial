class EliminarMovimientoFinanciero {
    constructor(movimientoFinancieroRepository) {
        this.movimientoFinancieroRepository = movimientoFinancieroRepository;
    }

    execute(id, usuarioActual) {
        return this.movimientoFinancieroRepository.eliminar(id, usuarioActual.id_usuario);
    }
}

module.exports = EliminarMovimientoFinanciero;

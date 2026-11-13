class EliminarFondo {
    constructor(fondoRepository) {
        this.fondoRepository = fondoRepository;
    }

    execute(id) {
        return this.fondoRepository.eliminar(id);
    }
}

module.exports = EliminarFondo;

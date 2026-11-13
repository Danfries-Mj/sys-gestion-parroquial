class EliminarActa {
    constructor(actaRepository) {
        this.actaRepository = actaRepository;
    }

    execute(id) {
        return this.actaRepository.eliminar(id);
    }
}

module.exports = EliminarActa;

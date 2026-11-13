class EliminarCierreMes {
    constructor(cierreMesRepository) {
        this.cierreMesRepository = cierreMesRepository;
    }

    execute(id) {
        return this.cierreMesRepository.eliminar(id);
    }
}

module.exports = EliminarCierreMes;

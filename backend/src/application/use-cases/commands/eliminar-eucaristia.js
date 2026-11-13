class EliminarEucaristia {
    constructor(eucaristiaRepository) {
        this.eucaristiaRepository = eucaristiaRepository;
    }

    execute(id) {
        return this.eucaristiaRepository.eliminar(id);
    }
}

module.exports = EliminarEucaristia;

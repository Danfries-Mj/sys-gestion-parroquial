class EliminarDonacion {
    constructor(donacionRepository) {
        this.donacionRepository = donacionRepository;
    }

    execute(id) {
        return this.donacionRepository.eliminar(id);
    }
}

module.exports = EliminarDonacion;

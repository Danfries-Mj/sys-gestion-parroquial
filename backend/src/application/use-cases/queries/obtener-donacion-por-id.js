class ObtenerDonacionPorId {
    constructor(donacionRepository) {
        this.donacionRepository = donacionRepository;
    }

    execute(id) {
        return this.donacionRepository.buscarPorId(id);
    }
}

module.exports = ObtenerDonacionPorId;

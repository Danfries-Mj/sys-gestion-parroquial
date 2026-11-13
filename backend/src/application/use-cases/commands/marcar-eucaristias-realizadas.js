class MarcarEucaristiasRealizadas {
    constructor(eucaristiaRepository) {
        this.eucaristiaRepository = eucaristiaRepository;
    }

    execute() {
        return this.eucaristiaRepository.marcarPasadasComoRealizadas();
    }
}

module.exports = MarcarEucaristiasRealizadas;

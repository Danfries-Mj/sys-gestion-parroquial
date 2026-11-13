class ObtenerPersonaPorId {
    constructor(personaRepository) {
        this.personaRepository = personaRepository;
    }

    execute(id) {
        return this.personaRepository.buscarPorId(id);
    }
}

module.exports = ObtenerPersonaPorId;

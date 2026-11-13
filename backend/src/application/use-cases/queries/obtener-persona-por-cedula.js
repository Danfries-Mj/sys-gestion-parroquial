class ObtenerPersonaPorCedula {
    constructor(personaRepository) {
        this.personaRepository = personaRepository;
    }

    execute(cedula) {
        return this.personaRepository.buscarPorCedula(cedula);
    }
}

module.exports = ObtenerPersonaPorCedula;

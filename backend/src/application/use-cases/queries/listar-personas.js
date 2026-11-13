class ListarPersonas {
    constructor(personaRepository) {
        this.personaRepository = personaRepository;
    }

    execute() {
        return this.personaRepository.listar();
    }
}

module.exports = ListarPersonas;

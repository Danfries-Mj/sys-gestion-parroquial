class EliminarPersona {
    constructor(personaRepository) {
        this.personaRepository = personaRepository;
    }

    execute(id) {
        return this.personaRepository.eliminar(id);
    }
}

module.exports = EliminarPersona;

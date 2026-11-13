class ActualizarPersona {
    constructor(personaRepository) {
        this.personaRepository = personaRepository;
    }

    execute(id, datos) {
        return this.personaRepository.actualizar(id, {
            nombres: datos.nombres,
            apellidos: datos.apellidos,
            telefono: datos.telefono
        });
    }
}

module.exports = ActualizarPersona;

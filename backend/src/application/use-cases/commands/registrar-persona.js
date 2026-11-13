const Persona = require('../../../domain/entities/persona');

class RegistrarPersona {
    constructor(personaRepository) {
        this.personaRepository = personaRepository;
    }

    /**
     * Si la cédula ya existe se devuelve la persona registrada en lugar de
     * duplicarla (persona.cedula es UNIQUE).
     */
    async execute(datos) {
        Persona.validarNueva(datos);

        const existente = await this.personaRepository.buscarPorCedula(datos.cedula);
        if (existente) {
            return existente;
        }

        return this.personaRepository.crear({
            cedula: datos.cedula,
            nombres: datos.nombres,
            apellidos: datos.apellidos,
            telefono: datos.telefono || null
        });
    }
}

module.exports = RegistrarPersona;

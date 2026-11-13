const Persona = require('../../domain/entities/persona');

class FakePersonaRepository {
    constructor(items = []) {
        this.items = items;
    }

    async buscarPorCedula(cedula) {
        return this.items.find((persona) => persona.cedula === cedula) || null;
    }

    async crear(datos) {
        const persona = new Persona({ idPersona: this.items.length + 1, ...datos });
        this.items.push(persona);
        return persona;
    }
}

module.exports = FakePersonaRepository;

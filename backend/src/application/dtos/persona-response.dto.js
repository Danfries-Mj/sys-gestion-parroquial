/** DTO de salida de persona con los nombres de campo que consume el frontend. */
class PersonaResponseDto {
    constructor(persona) {
        this.id_persona = persona.idPersona;
        this.cedula = persona.cedula;
        this.nombres = persona.nombres;
        this.apellidos = persona.apellidos;
        this.telefono = persona.telefono;
    }
}

module.exports = PersonaResponseDto;

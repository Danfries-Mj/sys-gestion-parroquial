const PersonaResponseDto = require('../dtos/persona-response.dto');

function toResponseDto(persona) {
    return persona ? new PersonaResponseDto(persona) : null;
}

function toResponseDtoList(personas) {
    return personas.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

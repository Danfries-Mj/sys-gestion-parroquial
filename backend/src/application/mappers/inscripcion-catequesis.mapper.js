const InscripcionCatequesisResponseDto = require('../dtos/inscripcion-catequesis-response.dto');

function toResponseDto(inscripcionCatequesis) {
    return inscripcionCatequesis ? new InscripcionCatequesisResponseDto(inscripcionCatequesis) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

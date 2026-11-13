const InscritoCatequesisResponseDto = require('../dtos/inscrito-catequesis-response.dto');

function toResponseDto(inscritoCatequesis) {
    return inscritoCatequesis ? new InscritoCatequesisResponseDto(inscritoCatequesis) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

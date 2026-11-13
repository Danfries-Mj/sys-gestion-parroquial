const ActaResponseDto = require('../dtos/acta-response.dto');

function toResponseDto(acta) {
    return acta ? new ActaResponseDto(acta) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

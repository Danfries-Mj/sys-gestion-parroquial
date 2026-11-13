const FondoResponseDto = require('../dtos/fondo-response.dto');

function toResponseDto(fondo) {
    return fondo ? new FondoResponseDto(fondo) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

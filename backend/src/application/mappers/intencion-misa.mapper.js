const IntencionMisaResponseDto = require('../dtos/intencion-misa-response.dto');

function toResponseDto(intencionMisa) {
    return intencionMisa ? new IntencionMisaResponseDto(intencionMisa) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

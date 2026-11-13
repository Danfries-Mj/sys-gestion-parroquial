const ComunicadoResponseDto = require('../dtos/comunicado-response.dto');

function toResponseDto(comunicado) {
    return comunicado ? new ComunicadoResponseDto(comunicado) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

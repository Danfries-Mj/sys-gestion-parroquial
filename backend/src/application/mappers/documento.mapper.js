const DocumentoResponseDto = require('../dtos/documento-response.dto');

function toResponseDto(documento) {
    return documento ? new DocumentoResponseDto(documento) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

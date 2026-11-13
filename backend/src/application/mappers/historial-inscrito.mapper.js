const HistorialInscritoResponseDto = require('../dtos/historial-inscrito-response.dto');

function toResponseDto(historialInscrito) {
    return historialInscrito ? new HistorialInscritoResponseDto(historialInscrito) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

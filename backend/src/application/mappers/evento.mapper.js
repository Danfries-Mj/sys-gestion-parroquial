const EventoResponseDto = require('../dtos/evento-response.dto');

function toResponseDto(evento) {
    return evento ? new EventoResponseDto(evento) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

const NotificacionResponseDto = require('../dtos/notificacion-response.dto');

function toResponseDto(notificacion) {
    return notificacion ? new NotificacionResponseDto(notificacion) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

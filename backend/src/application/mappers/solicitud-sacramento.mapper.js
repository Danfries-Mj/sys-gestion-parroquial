const SolicitudSacramentoResponseDto = require('../dtos/solicitud-sacramento-response.dto');

function toResponseDto(solicitudSacramento) {
    return solicitudSacramento ? new SolicitudSacramentoResponseDto(solicitudSacramento) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

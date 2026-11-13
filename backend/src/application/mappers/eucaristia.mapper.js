const EucaristiaResponseDto = require('../dtos/eucaristia-response.dto');

function toResponseDto(eucaristia) {
    return eucaristia ? new EucaristiaResponseDto(eucaristia) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

const CapillaResponseDto = require('../dtos/capilla-response.dto');

function toResponseDto(capilla) {
    return capilla ? new CapillaResponseDto(capilla) : null;
}

function toResponseDtoList(capillas) {
    return capillas.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

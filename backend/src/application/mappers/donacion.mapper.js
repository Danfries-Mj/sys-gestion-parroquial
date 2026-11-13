const DonacionResponseDto = require('../dtos/donacion-response.dto');

function toResponseDto(donacion) {
    return donacion ? new DonacionResponseDto(donacion) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

const CierreMesResponseDto = require('../dtos/cierre-mes-response.dto');

function toResponseDto(cierreMes) {
    return cierreMes ? new CierreMesResponseDto(cierreMes) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

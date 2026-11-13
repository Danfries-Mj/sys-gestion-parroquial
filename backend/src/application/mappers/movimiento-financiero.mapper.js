const MovimientoFinancieroResponseDto = require('../dtos/movimiento-financiero-response.dto');

function toResponseDto(movimientoFinanciero) {
    return movimientoFinanciero ? new MovimientoFinancieroResponseDto(movimientoFinanciero) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

const BeneficiarioSolicitudResponseDto = require('../dtos/beneficiario-solicitud-response.dto');

function toResponseDto(beneficiarioSolicitud) {
    return beneficiarioSolicitud ? new BeneficiarioSolicitudResponseDto(beneficiarioSolicitud) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

const CertificadoResponseDto = require('../dtos/certificado-response.dto');

function toResponseDto(certificado) {
    return certificado ? new CertificadoResponseDto(certificado) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

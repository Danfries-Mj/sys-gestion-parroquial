const RegistroAuditoriaResponseDto = require('../dtos/registro-auditoria-response.dto');

function toResponseDto(registroAuditoria) {
    return registroAuditoria ? new RegistroAuditoriaResponseDto(registroAuditoria) : null;
}

function toResponseDtoList(lista) {
    return lista.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

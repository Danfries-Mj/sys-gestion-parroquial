const UsuarioResponseDto = require('../dtos/usuario-response.dto');

function toResponseDto(usuario) {
    return usuario ? new UsuarioResponseDto(usuario) : null;
}

function toResponseDtoList(usuarios) {
    return usuarios.map(toResponseDto);
}

module.exports = { toResponseDto, toResponseDtoList };

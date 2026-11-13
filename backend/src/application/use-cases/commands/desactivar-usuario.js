class DesactivarUsuario {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    execute(id, idUsuarioEditor) {
        return this.usuarioRepository.cambiarEstado(id, false, idUsuarioEditor);
    }
}

module.exports = DesactivarUsuario;

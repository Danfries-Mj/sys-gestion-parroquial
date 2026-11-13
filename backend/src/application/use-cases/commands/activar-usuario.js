const { validarUnicoSacerdote } = require('./validar-unico-sacerdote');

class ActivarUsuario {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    async execute(id, idUsuarioEditor) {
        const usuario = await this.usuarioRepository.buscarPorId(id);

        if (usuario) {
            await validarUnicoSacerdote(this.usuarioRepository, usuario.rol, id);
        }

        return this.usuarioRepository.cambiarEstado(id, true, idUsuarioEditor);
    }
}

module.exports = ActivarUsuario;

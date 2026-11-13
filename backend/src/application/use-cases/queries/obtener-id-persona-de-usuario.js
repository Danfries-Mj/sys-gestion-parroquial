/** id_persona de la cuenta de un usuario (los certificados se asocian a la persona). */
class ObtenerIdPersonaDeUsuario {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    async execute(idUsuario) {
        const usuario = await this.usuarioRepository.buscarPorId(idUsuario);
        return usuario?.idPersona;
    }
}

module.exports = ObtenerIdPersonaDeUsuario;

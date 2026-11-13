class ObtenerUsuarioPorId {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    execute(id) {
        return this.usuarioRepository.buscarPorId(id);
    }
}

module.exports = ObtenerUsuarioPorId;

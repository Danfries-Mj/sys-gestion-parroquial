class ObtenerUsuarioPorCedula {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    execute(cedula) {
        return this.usuarioRepository.buscarPorCedula(cedula);
    }
}

module.exports = ObtenerUsuarioPorCedula;

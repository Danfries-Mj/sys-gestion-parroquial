const DURACION_CODIGO_MINUTOS = 15;

class SolicitarRecuperacion {
    constructor(usuarioRepository, hasher, enviarCorreoRecuperacion) {
        this.usuarioRepository = usuarioRepository;
        this.hasher = hasher;
        this.enviarCorreoRecuperacion = enviarCorreoRecuperacion;
    }

    generarCodigo() {
        return String(Math.floor(100000 + Math.random() * 900000));
    }

    async execute(correo) {
        const credenciales = await this.usuarioRepository.buscarCredencialesPorCorreo(correo);

        if (!credenciales || !credenciales.usuario.activo) {
            return;
        }

        const codigo = this.generarCodigo();
        const codigoHash = await this.hasher.hashear(codigo);
        const expira = new Date(Date.now() + DURACION_CODIGO_MINUTOS * 60 * 1000);

        await this.usuarioRepository.guardarCodigoRecuperacion(credenciales.usuario.idUsuario, codigoHash, expira);
        await this.enviarCorreoRecuperacion(correo, codigo);
    }
}

module.exports = SolicitarRecuperacion;

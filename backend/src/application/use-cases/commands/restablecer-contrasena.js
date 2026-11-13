const validarFortalezaContrasena = require('../../../domain/rules/fortaleza-contrasena');

class RestablecerContrasena {
    constructor(usuarioRepository, hasher) {
        this.usuarioRepository = usuarioRepository;
        this.hasher = hasher;
    }

    /** Devuelve false si el código no existe, expiró o no coincide. */
    async execute(correo, codigo, contrasenaNueva) {
        validarFortalezaContrasena(contrasenaNueva);

        const credenciales = await this.usuarioRepository.buscarCredencialesPorCorreo(correo);

        if (!credenciales || !credenciales.codigoRecuperacionHash || !credenciales.codigoRecuperacionExpira) {
            return false;
        }

        if (new Date(credenciales.codigoRecuperacionExpira) < new Date()) {
            return false;
        }

        const codigoValido = await this.hasher.comparar(codigo, credenciales.codigoRecuperacionHash);

        if (!codigoValido) {
            return false;
        }

        const contrasenaHash = await this.hasher.hashear(contrasenaNueva);
        await this.usuarioRepository.actualizarContrasenaYLimpiarCodigo(credenciales.usuario.idUsuario, contrasenaHash);

        return true;
    }
}

module.exports = RestablecerContrasena;

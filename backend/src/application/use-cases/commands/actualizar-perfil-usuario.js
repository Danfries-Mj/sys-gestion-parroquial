const ErrorNegocio = require('../../../domain/errors/error-negocio');
const validarFortalezaContrasena = require('../../../domain/rules/fortaleza-contrasena');

class ActualizarPerfilUsuario {
    constructor(usuarioRepository, hasher) {
        this.usuarioRepository = usuarioRepository;
        this.hasher = hasher;
    }

    async execute(id, datos) {
        if (datos.contrasena) {
            // D-16: se compara contra el hash guardado en la tabla usuarios
            // (vista_usuarios no lo incluye).
            const credenciales = await this.usuarioRepository.buscarCredencialesPorId(id);

            if (!credenciales) {
                throw new ErrorNegocio('Usuario no encontrado');
            }

            const contrasenaValida = await this.hasher.comparar(datos.contrasenaActual, credenciales.contrasenaHash);

            if (!contrasenaValida) {
                throw new ErrorNegocio('La contraseña actual es incorrecta');
            }
        }

        const payload = {
            nombres: datos.nombres,
            apellidos: datos.apellidos,
            telefono: datos.telefono,
            correo: datos.correo
        };

        if (datos.contrasena) {
            validarFortalezaContrasena(datos.contrasena);
            payload.contrasenaHash = await this.hasher.hashear(datos.contrasena);
        }

        return this.usuarioRepository.actualizarPerfil(id, payload);
    }
}

module.exports = ActualizarPerfilUsuario;

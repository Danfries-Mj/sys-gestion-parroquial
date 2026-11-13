/**
 * DTO de salida de usuario.
 *
 * Conserva los nombres de campo que hoy consume el frontend (snake_case)
 * y solo incluye los campos que trae la operación; nunca expone contraseñas
 * ni códigos de recuperación.
 */
class UsuarioResponseDto {
    constructor(usuario) {
        const campos = {
            id_usuario: usuario.idUsuario,
            id_persona: usuario.idPersona,
            correo: usuario.correo,
            rol: usuario.rol,
            id_capilla: usuario.idCapilla,
            activo: usuario.activo,
            fecha_registro: usuario.fechaRegistro,
            cedula: usuario.cedula,
            nombres: usuario.nombres,
            apellidos: usuario.apellidos,
            telefono: usuario.telefono,
            capilla_nombre: usuario.capillaNombre
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = UsuarioResponseDto;

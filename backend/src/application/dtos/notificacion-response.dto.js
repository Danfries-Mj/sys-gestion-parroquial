/**
 * DTO de salida de notificación.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class NotificacionResponseDto {
    constructor(notificacion) {
        const campos = {
            id_notificacion: notificacion.idNotificacion,
            id_usuario: notificacion.idUsuario,
            titulo: notificacion.titulo,
            mensaje: notificacion.mensaje,
            leida: notificacion.leida,
            fecha_creacion: notificacion.fechaCreacion
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = NotificacionResponseDto;

// Campos que el trigger de auditoría copia de la fila de `usuarios` y que no deben
// salir del backend (D-14): el hash de la contraseña y el del código de recuperación.
const CAMPOS_OCULTOS_DEL_DETALLE = Object.freeze(['contrasena_hash', 'codigo_recuperacion_hash']);

/** Copia del detalle sin los campos ocultos; el registro de la base no se modifica. */
function detalleVisible(detalle) {
    if (!detalle || typeof detalle !== 'object') return detalle;

    const visible = { ...detalle };
    for (const campo of CAMPOS_OCULTOS_DEL_DETALLE) {
        delete visible[campo];
    }
    return visible;
}

/**
 * DTO de salida de registro de auditoría.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case). Es una
 * lista blanca de campos y, dentro de `detalle`, quita los hashes de contraseña y de código de recuperación
 * (D-14, Clase 5: el DTO de salida decide qué se expone).
 */
class RegistroAuditoriaResponseDto {
    constructor(registroAuditoria) {
        const campos = {
            id_auditoria: registroAuditoria.idAuditoria,
            id_usuario: registroAuditoria.idUsuario,
            accion: registroAuditoria.accion,
            tabla_afectada: registroAuditoria.tablaAfectada,
            fecha: registroAuditoria.fecha,
            detalle: detalleVisible(registroAuditoria.detalle)
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = RegistroAuditoriaResponseDto;

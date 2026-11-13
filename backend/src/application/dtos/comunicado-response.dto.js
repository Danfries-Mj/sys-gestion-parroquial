/**
 * DTO de salida de comunicado.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class ComunicadoResponseDto {
    constructor(comunicado) {
        const campos = {
            id_comunicado: comunicado.idComunicado,
            titulo: comunicado.titulo,
            mensaje: comunicado.mensaje,
            id_capilla: comunicado.idCapilla,
            estado: comunicado.estado,
            creado_por: comunicado.creadoPor,
            fecha_creacion: comunicado.fechaCreacion,
            fecha_publicacion: comunicado.fechaPublicacion,
            capilla_nombre: comunicado.capillaNombre
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = ComunicadoResponseDto;

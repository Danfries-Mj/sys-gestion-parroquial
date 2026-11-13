/**
 * DTO de salida de acta.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class ActaResponseDto {
    constructor(acta) {
        const campos = {
            id_acta: acta.idActa,
            numero: acta.numero,
            titulo: acta.titulo,
            tipo: acta.tipo,
            id_capilla: acta.idCapilla,
            lugar: acta.lugar,
            descripcion: acta.descripcion,
            asistentes: acta.asistentes,
            fecha: acta.fecha,
            proxima_reunion: acta.proximaReunion,
            estado: acta.estado,
            creado_por: acta.creadoPor,
            capilla_nombre: acta.capillaNombre
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = ActaResponseDto;

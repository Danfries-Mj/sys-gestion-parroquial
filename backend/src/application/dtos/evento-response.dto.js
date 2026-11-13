/**
 * DTO de salida de evento.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class EventoResponseDto {
    constructor(evento) {
        const campos = {
            id_evento: evento.idEvento,
            nombre: evento.nombre,
            descripcion: evento.descripcion,
            tipo_ambito: evento.tipoAmbito,
            categoria: evento.categoria,
            id_capilla: evento.idCapilla,
            fecha: evento.fecha,
            hora_inicio: evento.horaInicio,
            hora_fin: evento.horaFin,
            lugar: evento.lugar,
            capacidad: evento.capacidad,
            estado: evento.estado,
            creado_por: evento.creadoPor,
            capilla_nombre: evento.capillaNombre
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = EventoResponseDto;

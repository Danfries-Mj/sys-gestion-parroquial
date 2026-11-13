/**
 * DTO de salida de historial.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class HistorialInscritoResponseDto {
    constructor(historialInscrito) {
        const campos = {
            id_historial: historialInscrito.idHistorial,
            id_inscrito: historialInscrito.idInscrito,
            comprobante: historialInscrito.comprobante,
            estado_anterior: historialInscrito.estadoAnterior,
            estado_nuevo: historialInscrito.estadoNuevo,
            nota: historialInscrito.nota,
            fecha_cambio: historialInscrito.fechaCambio
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = HistorialInscritoResponseDto;

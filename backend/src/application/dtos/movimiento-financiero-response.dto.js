/**
 * DTO de salida de movimiento financiero.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class MovimientoFinancieroResponseDto {
    constructor(movimientoFinanciero) {
        const campos = {
            id_movimiento: movimientoFinanciero.idMovimiento,
            tipo: movimientoFinanciero.tipo,
            categoria: movimientoFinanciero.categoria,
            descripcion: movimientoFinanciero.descripcion,
            id_fondo: movimientoFinanciero.idFondo,
            monto: movimientoFinanciero.monto,
            fecha: movimientoFinanciero.fecha,
            justificacion: movimientoFinanciero.justificacion,
            registrado_por: movimientoFinanciero.registradoPor,
            fondo_nombre: movimientoFinanciero.fondoNombre,
            id_capilla: movimientoFinanciero.idCapilla
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = MovimientoFinancieroResponseDto;

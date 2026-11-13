/**
 * DTO de salida de fondo.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class FondoResponseDto {
    constructor(fondo) {
        const campos = {
            id_fondo: fondo.idFondo,
            nombre: fondo.nombre,
            descripcion: fondo.descripcion,
            saldo_actual: fondo.saldoActual,
            id_capilla: fondo.idCapilla,
            capilla_nombre: fondo.capillaNombre
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = FondoResponseDto;

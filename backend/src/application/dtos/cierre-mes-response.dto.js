/**
 * DTO de salida de cierre mensual.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class CierreMesResponseDto {
    constructor(cierreMes) {
        const campos = {
            id_cierre: cierreMes.idCierre,
            mes: cierreMes.mes,
            anio: cierreMes.anio,
            total_ingresos: cierreMes.totalIngresos,
            total_egresos: cierreMes.totalEgresos,
            estado: cierreMes.estado,
            fecha_generacion: cierreMes.fechaGeneracion,
            generado_por: cierreMes.generadoPor,
            id_capilla: cierreMes.idCapilla,
            capilla_nombre: cierreMes.capillaNombre
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = CierreMesResponseDto;

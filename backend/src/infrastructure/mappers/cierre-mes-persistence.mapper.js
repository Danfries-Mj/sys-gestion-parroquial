const CierreMes = require('../../domain/entities/cierre-mes');

function toDomain(row) {
    if (!row) return null;

    return new CierreMes({
        idCierre: row.id_cierre,
        mes: row.mes,
        anio: row.anio,
        totalIngresos: row.total_ingresos,
        totalEgresos: row.total_egresos,
        estado: row.estado,
        fechaGeneracion: row.fecha_generacion,
        generadoPor: row.generado_por,
        idCapilla: row.id_capilla,
        capillaNombre: row.capilla_nombre
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

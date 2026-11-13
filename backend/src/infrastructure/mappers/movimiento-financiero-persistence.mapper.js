const MovimientoFinanciero = require('../../domain/entities/movimiento-financiero');

function toDomain(row) {
    if (!row) return null;

    return new MovimientoFinanciero({
        idMovimiento: row.id_movimiento,
        tipo: row.tipo,
        categoria: row.categoria,
        descripcion: row.descripcion,
        idFondo: row.id_fondo,
        monto: row.monto,
        fecha: row.fecha,
        justificacion: row.justificacion,
        registradoPor: row.registrado_por,
        fondoNombre: row.fondo_nombre,
        idCapilla: row.id_capilla
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

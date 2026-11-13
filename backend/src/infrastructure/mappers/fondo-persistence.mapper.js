const Fondo = require('../../domain/entities/fondo');

function toDomain(row) {
    if (!row) return null;

    return new Fondo({
        idFondo: row.id_fondo,
        nombre: row.nombre,
        descripcion: row.descripcion,
        saldoActual: row.saldo_actual,
        idCapilla: row.id_capilla,
        capillaNombre: row.capilla_nombre
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

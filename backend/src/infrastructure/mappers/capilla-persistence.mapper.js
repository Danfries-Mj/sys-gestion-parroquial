const Capilla = require('../../domain/entities/capilla');

function toDomain(row) {
    if (!row) return null;

    return new Capilla({
        idCapilla: row.id_capilla,
        nombre: row.nombre,
        direccion: row.direccion,
        telefono: row.telefono,
        activa: row.activa
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

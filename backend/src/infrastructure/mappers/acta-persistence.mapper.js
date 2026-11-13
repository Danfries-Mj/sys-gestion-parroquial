const Acta = require('../../domain/entities/acta');

function toDomain(row) {
    if (!row) return null;

    return new Acta({
        idActa: row.id_acta,
        numero: row.numero,
        titulo: row.titulo,
        tipo: row.tipo,
        idCapilla: row.id_capilla,
        lugar: row.lugar,
        descripcion: row.descripcion,
        asistentes: row.asistentes,
        fecha: row.fecha,
        proximaReunion: row.proxima_reunion,
        estado: row.estado,
        creadoPor: row.creado_por,
        capillaNombre: row.capilla_nombre
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

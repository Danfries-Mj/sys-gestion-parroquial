const Evento = require('../../domain/entities/evento');

function toDomain(row) {
    if (!row) return null;

    return new Evento({
        idEvento: row.id_evento,
        nombre: row.nombre,
        descripcion: row.descripcion,
        tipoAmbito: row.tipo_ambito,
        categoria: row.categoria,
        idCapilla: row.id_capilla,
        fecha: row.fecha,
        horaInicio: row.hora_inicio,
        horaFin: row.hora_fin,
        lugar: row.lugar,
        capacidad: row.capacidad,
        estado: row.estado,
        creadoPor: row.creado_por,
        capillaNombre: row.capilla_nombre
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

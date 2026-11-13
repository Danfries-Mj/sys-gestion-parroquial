const Comunicado = require('../../domain/entities/comunicado');

function toDomain(row) {
    if (!row) return null;

    return new Comunicado({
        idComunicado: row.id_comunicado,
        titulo: row.titulo,
        mensaje: row.mensaje,
        idCapilla: row.id_capilla,
        estado: row.estado,
        creadoPor: row.creado_por,
        fechaCreacion: row.fecha_creacion,
        fechaPublicacion: row.fecha_publicacion,
        capillaNombre: row.capilla_nombre
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

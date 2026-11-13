const Notificacion = require('../../domain/entities/notificacion');

function toDomain(row) {
    if (!row) return null;

    return new Notificacion({
        idNotificacion: row.id_notificacion,
        idUsuario: row.id_usuario,
        titulo: row.titulo,
        mensaje: row.mensaje,
        leida: row.leida,
        fechaCreacion: row.fecha_creacion
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

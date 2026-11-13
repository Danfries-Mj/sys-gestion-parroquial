const RegistroAuditoria = require('../../domain/entities/registro-auditoria');

function toDomain(row) {
    if (!row) return null;

    return new RegistroAuditoria({
        idAuditoria: row.id_auditoria,
        idUsuario: row.id_usuario,
        accion: row.accion,
        tablaAfectada: row.tabla_afectada,
        fecha: row.fecha,
        detalle: row.detalle
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

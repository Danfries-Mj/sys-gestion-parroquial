const HistorialInscrito = require('../../domain/entities/historial-inscrito');

function toDomain(row) {
    if (!row) return null;

    return new HistorialInscrito({
        idHistorial: row.id_historial,
        idInscrito: row.id_inscrito,
        comprobante: row.comprobante,
        estadoAnterior: row.estado_anterior,
        estadoNuevo: row.estado_nuevo,
        nota: row.nota,
        fechaCambio: row.fecha_cambio
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

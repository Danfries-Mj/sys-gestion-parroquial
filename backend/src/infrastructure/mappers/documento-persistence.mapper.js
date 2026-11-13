const Documento = require('../../domain/entities/documento');

function toDomain(row) {
    if (!row) return null;

    return new Documento({
        idDocumento: row.id_documento,
        idUsuario: row.id_usuario,
        tipo: row.tipo,
        archivoNombre: row.archivo_nombre,
        archivoUrl: row.archivo_url,
        mimeType: row.mime_type,
        fechaSubida: row.fecha_subida
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

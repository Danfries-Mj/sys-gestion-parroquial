const Certificado = require('../../domain/entities/certificado');

function toDomain(row) {
    if (!row) return null;

    return new Certificado({
        idCertificado: row.id_certificado,
        idPersona: row.id_persona,
        tipo: row.tipo,
        idCapilla: row.id_capilla,
        estado: row.estado,
        fechaSolicitud: row.fecha_solicitud,
        fechaEmision: row.fecha_emision,
        archivoUrl: row.archivo_url,
        archivoNombre: row.archivo_nombre,
        mimeType: row.mime_type,
        capillaNombre: row.capilla_nombre,
        solicitanteNombres: row.solicitante_nombres,
        solicitanteApellidos: row.solicitante_apellidos
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

const BeneficiarioSolicitud = require('../../domain/entities/beneficiario-solicitud');

function toDomain(row) {
    if (!row) return null;

    return new BeneficiarioSolicitud({
        idBeneficiario: row.id_beneficiario,
        idSolicitud: row.id_solicitud,
        rolBeneficiario: row.rol_beneficiario,
        nombres: row.nombres,
        apellidos: row.apellidos,
        cedula: row.cedula,
        idPersona: row.id_persona,
        telefono: row.telefono
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

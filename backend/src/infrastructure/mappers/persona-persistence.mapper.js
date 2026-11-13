const Persona = require('../../domain/entities/persona');

function toDomain(row) {
    if (!row) return null;

    return new Persona({
        idPersona: row.id_persona,
        cedula: row.cedula,
        nombres: row.nombres,
        apellidos: row.apellidos,
        telefono: row.telefono
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

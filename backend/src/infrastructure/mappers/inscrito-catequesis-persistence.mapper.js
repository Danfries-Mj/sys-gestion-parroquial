const InscritoCatequesis = require('../../domain/entities/inscrito-catequesis');

function toDomain(row) {
    if (!row) return null;

    return new InscritoCatequesis({
        idInscrito: row.id_inscrito,
        idInscripcion: row.id_inscripcion,
        cedula: row.cedula,
        nombres: row.nombres,
        nivel: row.nivel,
        idCapilla: row.id_capilla,
        idCatequista: row.id_catequista,
        fechaInscripcion: row.fecha_inscripcion,
        monto: row.monto,
        comprobante: row.comprobante,
        estado: row.estado,
        capillaNombre: row.capilla_nombre,
        catequistaNombres: row.catequista_nombres,
        catequistaApellidos: row.catequista_apellidos
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

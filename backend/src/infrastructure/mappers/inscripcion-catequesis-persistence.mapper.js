const InscripcionCatequesis = require('../../domain/entities/inscripcion-catequesis');

function toDomain(row) {
    if (!row) return null;

    return new InscripcionCatequesis({
        idInscripcion: row.id_inscripcion,
        idLaico: row.id_laico,
        nivel: row.nivel,
        idCapilla: row.id_capilla,
        monto: row.monto,
        pagoConfirmado: row.pago_confirmado,
        fechaSolicitud: row.fecha_solicitud,
        estado: row.estado,
        idRevisor: row.id_revisor,
        idDocumento: row.id_documento,
        capillaNombre: row.capilla_nombre,
        laicoNombres: row.laico_nombres,
        laicoApellidos: row.laico_apellidos,
        laicoCedula: row.laico_cedula
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

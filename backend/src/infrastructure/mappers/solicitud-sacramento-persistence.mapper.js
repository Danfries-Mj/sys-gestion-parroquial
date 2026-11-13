const SolicitudSacramento = require('../../domain/entities/solicitud-sacramento');
const { toDomainList: beneficiariosToDomain } = require('./beneficiario-solicitud-persistence.mapper');

function toDomain(row, beneficiarios = row?.beneficiarios) {
    if (!row) return null;

    return new SolicitudSacramento({
        idSolicitud: row.id_solicitud,
        idUsuario: row.id_usuario,
        sacramento: row.sacramento,
        modalidad: row.modalidad,
        idCapilla: row.id_capilla,
        idDocumento: row.id_documento,
        fechaSolicitud: row.fecha_solicitud,
        fechaAsignada: row.fecha_asignada,
        horaInicio: row.hora_inicio,
        horaFin: row.hora_fin,
        estado: row.estado,
        capillaNombre: row.capilla_nombre,
        solicitanteNombres: row.solicitante_nombres,
        solicitanteApellidos: row.solicitante_apellidos,
        beneficiarios: beneficiarios ? beneficiariosToDomain(beneficiarios) : undefined
    });
}

function toDomainList(rows) {
    return rows.map((row) => toDomain(row));
}

module.exports = { toDomain, toDomainList };

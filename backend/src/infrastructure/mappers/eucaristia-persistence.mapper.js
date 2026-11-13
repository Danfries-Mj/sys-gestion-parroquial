const Eucaristia = require('../../domain/entities/eucaristia');

function toDomain(row) {
    if (!row) return null;

    return new Eucaristia({
        idEucaristia: row.id_eucaristia,
        idCapilla: row.id_capilla,
        diaSemana: row.dia_semana,
        fecha: row.fecha,
        horaInicio: row.hora_inicio,
        horaFin: row.hora_fin,
        idSacerdote: row.id_sacerdote,
        estado: row.estado,
        idSolicitud: row.id_solicitud,
        idEvento: row.id_evento,
        capillaNombre: row.capilla_nombre,
        sacerdoteNombres: row.sacerdote_nombres,
        sacerdoteApellidos: row.sacerdote_apellidos
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

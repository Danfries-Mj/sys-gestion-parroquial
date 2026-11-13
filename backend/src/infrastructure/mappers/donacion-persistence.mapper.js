const Donacion = require('../../domain/entities/donacion');

function toDomain(row) {
    if (!row) return null;

    return new Donacion({
        idDonacion: row.id_donacion,
        idUsuario: row.id_usuario,
        idCapilla: row.id_capilla,
        fecha: row.fecha,
        monto: row.monto,
        estado: row.estado,
        idDocumento: row.id_documento,
        idFondo: row.id_fondo,
        capillaNombre: row.capilla_nombre,
        donanteNombres: row.donante_nombres,
        donanteApellidos: row.donante_apellidos,
        fondoNombre: row.fondo_nombre,
        fondoIdCapilla: row.fondo_id_capilla
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

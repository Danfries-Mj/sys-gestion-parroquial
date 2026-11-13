const IntencionMisa = require('../../domain/entities/intencion-misa');

function toDomain(row) {
    if (!row) return null;

    return new IntencionMisa({
        idIntencion: row.id_intencion,
        idUsuario: row.id_usuario,
        nombreMencionar: row.nombre_mencionar,
        tipo: row.tipo,
        fechaDeseada: row.fecha_deseada,
        idEucaristia: row.id_eucaristia,
        estado: row.estado,
        solicitanteNombres: row.solicitante_nombres,
        solicitanteApellidos: row.solicitante_apellidos,
        idCapilla: row.id_capilla
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

module.exports = { toDomain, toDomainList };

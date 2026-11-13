const { Usuario } = require('../../domain/entities/usuario');

function toDomain(row) {
    if (!row) return null;

    return new Usuario({
        idUsuario: row.id_usuario,
        idPersona: row.id_persona,
        correo: row.correo,
        rol: row.rol,
        idCapilla: row.id_capilla,
        activo: row.activo,
        fechaRegistro: row.fecha_registro,
        cedula: row.cedula,
        nombres: row.nombres,
        apellidos: row.apellidos,
        telefono: row.telefono,
        capillaNombre: row.capilla_nombre
    });
}

function toDomainList(rows) {
    return rows.map(toDomain);
}

/**
 * Credenciales del usuario: se mantienen fuera de la entidad para que los
 * hashes nunca lleguen a un DTO de salida.
 */
function toCredenciales(row) {
    if (!row) return null;

    return Object.freeze({
        usuario: toDomain(row),
        contrasenaHash: row.contrasena_hash,
        codigoRecuperacionHash: row.codigo_recuperacion_hash,
        codigoRecuperacionExpira: row.codigo_recuperacion_expira
    });
}

module.exports = { toDomain, toDomainList, toCredenciales };

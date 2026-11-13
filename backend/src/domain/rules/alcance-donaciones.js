const { FONDOS_PARROQUIALES } = require('./fondos-parroquiales');

/**
 * Un Tesorero solo gestiona donaciones de su alcance: el de capilla, las de su
 * capilla; el general (sin capilla), las dirigidas a fondos parroquiales. El
 * Sacerdote no tiene restricción. Recibe el usuario del token y una entidad Donacion.
 */
function puedeGestionarDonacion(usuario, donacion) {
    if (!donacion) return false;
    if (usuario.rol === 'Sacerdote') return true;
    if (usuario.rol !== 'Tesorero') return false;

    if ((usuario.id_capilla ?? null) === null) {
        return donacion.idFondo != null && FONDOS_PARROQUIALES.includes(donacion.fondoNombre);
    }

    if (donacion.idFondo == null) {
        return donacion.idCapilla === usuario.id_capilla;
    }

    return donacion.fondoIdCapilla === usuario.id_capilla;
}

module.exports = { puedeGestionarDonacion };

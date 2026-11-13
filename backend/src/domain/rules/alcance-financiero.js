/**
 * Reglas de alcance de Finanzas. Un usuario "parroquial" no tiene capilla asignada.
 * Reciben el usuario autenticado tal como lo entrega el token (snake_case) y una
 * entidad Fondo.
 */
const esParroquial = (usuario) => (usuario.id_capilla ?? null) === null;

/** Registrar movimientos en un fondo: el Tesorero solo en los de su alcance exacto. */
function puedeOperarFondo(usuario, fondo) {
    if (!fondo) return false;

    if (usuario.rol === 'Tesorero') {
        return (fondo.idCapilla ?? null) === (usuario.id_capilla ?? null);
    }

    return true;
}

/**
 * Editar nombre y descripción de un fondo es una acción parroquial: solo el
 * Sacerdote o el Tesorero sin capilla.
 */
function puedeEditarDatosFondo(usuario) {
    if (usuario.rol === 'Sacerdote') return true;
    return usuario.rol === 'Tesorero' && esParroquial(usuario);
}

/**
 * Editar un movimiento ya registrado: el Tesorero parroquial edita cualquiera;
 * el de capilla, solo los de los fondos de su capilla.
 */
function puedeEditarMovimientoDeFondo(usuario, fondo) {
    if (!fondo) return false;
    if (usuario.rol === 'Tesorero' && esParroquial(usuario)) return true;
    return puedeOperarFondo(usuario, fondo);
}

/** Roles cuyo listado de fondos y movimientos se limita a su capilla. */
const tieneAlcancePorCapilla = (usuario) => usuario.rol === 'Tesorero' || usuario.rol === 'Coordinador';

module.exports = {
    esParroquial,
    puedeOperarFondo,
    puedeEditarDatosFondo,
    puedeEditarMovimientoDeFondo,
    tieneAlcancePorCapilla
};

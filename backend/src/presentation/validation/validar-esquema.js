const InputError = require('../errors/input-error');

/**
 * Validación con esquema propio (Clase 5 / validación de DTO).
 *
 * - Solo se copian los campos declarados en el esquema (lista blanca).
 * - Los obligatorios se comprueban igual que el código original
 *   (un valor vacío, null o ausente no es válido) y se responde con el
 *   mismo mensaje que el sistema mostraba antes.
 */
function validarEsquema(body, esquema) {
    const datos = body && typeof body === 'object' && !Array.isArray(body) ? body : {};

    const faltantes = esquema.obligatorios.filter((campo) => !datos[campo]);

    if (faltantes.length) {
        throw new InputError(
            faltantes.map((campo) => ({ field: campo, message: esquema.mensajeObligatorios }))
        );
    }

    for (const regla of esquema.reglas || []) {
        if (!regla.valida(datos)) {
            throw new InputError([{ field: regla.campo, message: regla.mensaje }]);
        }
    }

    const resultado = {};
    for (const campo of esquema.campos) {
        resultado[campo] = datos[campo];
    }

    return Object.freeze(resultado);
}

module.exports = validarEsquema;

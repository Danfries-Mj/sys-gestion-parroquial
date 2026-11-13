const Capilla = require('../../domain/entities/capilla');

// Claves del catálogo de capillas (D-09). Mismo formato que el taller: sistema:recurso[:id].
const CLAVE_LISTA = 'sys:capillas';
const claveCapilla = (id) => `sys:capilla:${Number(id)}`;

// Tiempo de vida de las copias. La invalidación tras cada escritura es la que
// mantiene el catálogo al día; el TTL acota cuánto podría durar una copia vieja
// si una invalidación fallara (Clase 10: expiración e invalidación son distintas).
const TTL_SEGUNDOS = 60;

/** La caché guarda datos serializados; al leer se reconstruye la entidad inmutable. */
const aEntidad = (datos) => (datos ? new Capilla(datos) : null);

/**
 * Elimina las copias afectadas por una escritura ya confirmada. Si la caché falla,
 * la escritura no se deshace (ya ocurrió): se registra y la copia vieja expira por TTL.
 */
async function invalidarCapillas(cache, log, id) {
    try {
        await cache.remove(CLAVE_LISTA);
        if (id !== undefined) {
            await cache.remove(claveCapilla(id));
        }
        log('cache_invalidated', { recurso: 'capillas', id });
        return true;
    } catch (error) {
        log('cache_invalidation_failed_after_write', { recurso: 'capillas', id, error: error.message });
        return false;
    }
}

module.exports = { CLAVE_LISTA, claveCapilla, TTL_SEGUNDOS, aEntidad, invalidarCapillas };

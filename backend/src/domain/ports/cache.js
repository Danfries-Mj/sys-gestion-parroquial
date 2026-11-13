/**
 * Puerto de caché (Clase 10, Cache-Aside). El caso de uso coordina la lectura:
 * busca la clave, y si falta, consulta el repositorio y guarda la copia.
 */
class Cache {
    async get(_key) {
        throw new Error('Cache.get debe ser implementado');
    }

    async set(_key, _value, _ttlSeconds) {
        throw new Error('Cache.set debe ser implementado');
    }

    async remove(_key) {
        throw new Error('Cache.remove debe ser implementado');
    }
}

module.exports = Cache;

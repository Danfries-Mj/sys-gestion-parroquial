const Cache = require('../../domain/ports/cache');

/**
 * Adaptador de caché en memoria del proceso (Map + TTL), copiado del taller.
 * Guarda una copia serializada: quien lee recibe un objeto nuevo y no puede
 * modificar la entrada guardada.
 */
class MemoryCache extends Cache {
    constructor() {
        super();
        this.items = new Map();
    }

    async get(key) {
        const item = this.items.get(key);
        if (!item) return null;
        if (Date.now() >= item.expiresAt) {
            this.items.delete(key);
            return null;
        }
        return JSON.parse(item.json);
    }

    async set(key, value, ttlSeconds) {
        this.items.set(key, {
            json: JSON.stringify(value),
            expiresAt: Date.now() + ttlSeconds * 1000
        });
    }

    async remove(key) {
        this.items.delete(key);
    }
}

module.exports = MemoryCache;
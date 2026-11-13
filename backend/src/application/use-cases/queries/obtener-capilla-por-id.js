const { claveCapilla, TTL_SEGUNDOS, aEntidad } = require('../../cache/cache-capillas');

/** Cache-Aside por id, como FindEmployeeById del taller. */
class ObtenerCapillaPorId {
    constructor(capillaRepository, cache, log, ttlSeconds = TTL_SEGUNDOS) {
        this.capillaRepository = capillaRepository;
        this.cache = cache;
        this.log = log;
        this.ttlSeconds = ttlSeconds;
    }

    async execute(id) {
        const key = claveCapilla(id);

        const cached = await this.cache.get(key);
        if (cached !== null) {
            this.log('cache_hit', { key });
            return aEntidad(cached);
        }

        this.log('cache_miss', { key });
        const capilla = await this.capillaRepository.buscarPorId(id);

        // Solo se guardan capillas existentes: un "no encontrada" no se cachea.
        if (capilla) {
            await this.cache.set(key, capilla, this.ttlSeconds);
        }

        return capilla;
    }
}

module.exports = ObtenerCapillaPorId;

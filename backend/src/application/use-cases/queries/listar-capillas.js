const { CLAVE_LISTA, TTL_SEGUNDOS, aEntidad } = require('../../cache/cache-capillas');

/** Cache-Aside sobre el catálogo de capillas (D-09). */
class ListarCapillas {
    constructor(capillaRepository, cache, log, ttlSeconds = TTL_SEGUNDOS) {
        this.capillaRepository = capillaRepository;
        this.cache = cache;
        this.log = log;
        this.ttlSeconds = ttlSeconds;
    }

    async execute() {
        const cached = await this.cache.get(CLAVE_LISTA);
        if (cached !== null) {
            this.log('cache_hit', { key: CLAVE_LISTA });
            return cached.map(aEntidad);
        }

        this.log('cache_miss', { key: CLAVE_LISTA });
        const capillas = await this.capillaRepository.listar();
        await this.cache.set(CLAVE_LISTA, capillas, this.ttlSeconds);

        return capillas;
    }
}

module.exports = ListarCapillas;

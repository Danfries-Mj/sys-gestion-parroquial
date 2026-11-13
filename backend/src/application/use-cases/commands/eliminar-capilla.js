const { invalidarCapillas } = require('../../cache/cache-capillas');

class EliminarCapilla {
    constructor(capillaRepository, cache, log) {
        this.capillaRepository = capillaRepository;
        this.cache = cache;
        this.log = log;
    }

    async execute(id) {
        const capilla = await this.capillaRepository.eliminar(id);

        if (capilla) {
            await invalidarCapillas(this.cache, this.log, id);
        }
        return capilla;
    }
}

module.exports = EliminarCapilla;

const { invalidarCapillas } = require('../../cache/cache-capillas');

class ActualizarCapilla {
    constructor(capillaRepository, cache, log) {
        this.capillaRepository = capillaRepository;
        this.cache = cache;
        this.log = log;
    }

    async execute(id, datos) {
        const capilla = await this.capillaRepository.actualizar(id, {
            nombre: datos.nombre,
            direccion: datos.direccion,
            telefono: datos.telefono,
            activa: datos.activa !== undefined ? datos.activa : true
        });

        if (capilla) {
            await invalidarCapillas(this.cache, this.log, id);
        }
        return capilla;
    }
}

module.exports = ActualizarCapilla;

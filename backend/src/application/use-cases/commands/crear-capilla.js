const { invalidarCapillas } = require('../../cache/cache-capillas');

class CrearCapilla {
    constructor(capillaRepository, cache, log) {
        this.capillaRepository = capillaRepository;
        this.cache = cache;
        this.log = log;
    }

    async execute(datos) {
        const capilla = await this.capillaRepository.crear({
            nombre: datos.nombre,
            direccion: datos.direccion,
            telefono: datos.telefono
        });

        // La invalidación va después de la escritura: si la escritura falla, la
        // copia en caché sigue representando el dato vigente.
        await invalidarCapillas(this.cache, this.log);
        return capilla;
    }
}

module.exports = CrearCapilla;

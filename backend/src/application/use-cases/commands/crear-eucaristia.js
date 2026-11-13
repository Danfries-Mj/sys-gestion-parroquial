const { validarEucaristiaNoDuplicada, datosEucaristia } = require('./validar-eucaristia-no-duplicada');

class CrearEucaristia {
    constructor(eucaristiaRepository) {
        this.eucaristiaRepository = eucaristiaRepository;
    }

    async execute(datos) {
        await validarEucaristiaNoDuplicada(this.eucaristiaRepository, datos, null);
        return this.eucaristiaRepository.crear(datosEucaristia(datos));
    }
}

module.exports = CrearEucaristia;

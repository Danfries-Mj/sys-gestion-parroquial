const { validarEucaristiaNoDuplicada, datosEucaristia } = require('./validar-eucaristia-no-duplicada');

class ActualizarEucaristia {
    constructor(eucaristiaRepository) {
        this.eucaristiaRepository = eucaristiaRepository;
    }

    async execute(id, datos) {
        await validarEucaristiaNoDuplicada(this.eucaristiaRepository, datos, id);
        return this.eucaristiaRepository.actualizar(id, datosEucaristia(datos));
    }
}

module.exports = ActualizarEucaristia;

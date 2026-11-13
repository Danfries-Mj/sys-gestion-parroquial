const EucaristiaSpecification = require('../../../domain/specifications/eucaristia-specification');

class ListarEucaristias {
    constructor(eucaristiaRepository) {
        this.eucaristiaRepository = eucaristiaRepository;
    }

    execute(filtros) {
        return this.eucaristiaRepository.buscar(new EucaristiaSpecification(filtros));
    }
}

module.exports = ListarEucaristias;

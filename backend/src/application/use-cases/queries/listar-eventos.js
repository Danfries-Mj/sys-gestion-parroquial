const EventoSpecification = require('../../../domain/specifications/evento-specification');

class ListarEventos {
    constructor(eventoRepository) {
        this.eventoRepository = eventoRepository;
    }

    execute(filtros) {
        return this.eventoRepository.buscar(new EventoSpecification(filtros));
    }
}

module.exports = ListarEventos;

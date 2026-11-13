/**
 * Puerto de salida de eventos.
 */
class EventoRepository {
    async buscar(_specification) {
        throw new Error('EventoRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('EventoRepository.buscarPorId debe ser implementado');
    }

    /** Bloquea el evento hasta el fin de la transacción (concurrencia pesimista). */
    async buscarPorIdParaActualizar(_id) {
        throw new Error('EventoRepository.buscarPorIdParaActualizar debe ser implementado');
    }

    async buscarEucaristiaDuplicada(_fecha, _horaInicio, _idExcluir) {
        throw new Error('EventoRepository.buscarEucaristiaDuplicada debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('EventoRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos) {
        throw new Error('EventoRepository.actualizar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('EventoRepository.eliminar debe ser implementado');
    }
}

module.exports = EventoRepository;

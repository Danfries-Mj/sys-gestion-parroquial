/**
 * Puerto de salida de eucaristías (horarios de misa).
 */
class EucaristiaRepository {
    async buscar(_specification) {
        throw new Error('EucaristiaRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('EucaristiaRepository.buscarPorId debe ser implementado');
    }

    /** Bloquea la eucaristía vinculada al evento hasta el fin de la transacción. */
    async buscarPorIdEventoParaActualizar(_idEvento) {
        throw new Error('EucaristiaRepository.buscarPorIdEventoParaActualizar debe ser implementado');
    }

    async buscarDuplicada(_idCapilla, _diaSemana, _horaInicio, _idExcluir) {
        throw new Error('EucaristiaRepository.buscarDuplicada debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('EucaristiaRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos) {
        throw new Error('EucaristiaRepository.actualizar debe ser implementado');
    }

    async marcarPasadasComoRealizadas() {
        throw new Error('EucaristiaRepository.marcarPasadasComoRealizadas debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('EucaristiaRepository.eliminar debe ser implementado');
    }
}

module.exports = EucaristiaRepository;

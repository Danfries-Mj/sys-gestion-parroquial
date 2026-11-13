/**
 * Puerto de salida de actas.
 */
class ActaRepository {
    async buscar(_specification) {
        throw new Error('ActaRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('ActaRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('ActaRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos) {
        throw new Error('ActaRepository.actualizar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('ActaRepository.eliminar debe ser implementado');
    }
}

module.exports = ActaRepository;

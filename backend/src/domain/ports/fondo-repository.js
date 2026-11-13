/**
 * Puerto de salida de fondos.
 */
class FondoRepository {
    async buscar(_specification) {
        throw new Error('FondoRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('FondoRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('FondoRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos) {
        throw new Error('FondoRepository.actualizar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('FondoRepository.eliminar debe ser implementado');
    }
}

module.exports = FondoRepository;

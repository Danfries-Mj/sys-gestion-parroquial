/**
 * Puerto de salida de capillas.
 */
class CapillaRepository {
    async listar() {
        throw new Error('CapillaRepository.listar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('CapillaRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('CapillaRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos) {
        throw new Error('CapillaRepository.actualizar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('CapillaRepository.eliminar debe ser implementado');
    }
}

module.exports = CapillaRepository;

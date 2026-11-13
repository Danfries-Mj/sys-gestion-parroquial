/**
 * Puerto de salida de comunicados.
 */
class ComunicadoRepository {
    async buscar(_specification) {
        throw new Error('ComunicadoRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('ComunicadoRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('ComunicadoRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos) {
        throw new Error('ComunicadoRepository.actualizar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('ComunicadoRepository.eliminar debe ser implementado');
    }
}

module.exports = ComunicadoRepository;

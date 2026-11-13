/**
 * Puerto de salida del historial de cambios de estado de un inscrito.
 */
class HistorialInscritoRepository {
    async listarPorInscrito(_idInscrito) {
        throw new Error('HistorialInscritoRepository.listarPorInscrito debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('HistorialInscritoRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('HistorialInscritoRepository.crear debe ser implementado');
    }
}

module.exports = HistorialInscritoRepository;

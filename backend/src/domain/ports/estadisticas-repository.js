/**
 * Puerto de salida de estadísticas públicas.
 */
class EstadisticasRepository {
    async obtenerPublicas() {
        throw new Error('EstadisticasRepository.obtenerPublicas debe ser implementado');
    }
}

module.exports = EstadisticasRepository;

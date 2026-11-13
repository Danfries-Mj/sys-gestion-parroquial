/**
 * Puerto de salida de cierres mensuales.
 */
class CierreMesRepository {
    async buscar(_specification) {
        throw new Error('CierreMesRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('CierreMesRepository.buscarPorId debe ser implementado');
    }

    async buscarPorPeriodo(_mes, _anio, _idCapilla) {
        throw new Error('CierreMesRepository.buscarPorPeriodo debe ser implementado');
    }

    async calcularTotales(_mes, _anio, _idCapilla) {
        throw new Error('CierreMesRepository.calcularTotales debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('CierreMesRepository.crear debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('CierreMesRepository.eliminar debe ser implementado');
    }
}

module.exports = CierreMesRepository;

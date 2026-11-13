/**
 * Puerto de salida de intenciones de misa.
 */
class IntencionMisaRepository {
    async buscar(_specification) {
        throw new Error('IntencionMisaRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('IntencionMisaRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('IntencionMisaRepository.crear debe ser implementado');
    }

    async asignar(_id, _idEucaristia) {
        throw new Error('IntencionMisaRepository.asignar debe ser implementado');
    }

    async rechazar(_id) {
        throw new Error('IntencionMisaRepository.rechazar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('IntencionMisaRepository.eliminar debe ser implementado');
    }
}

module.exports = IntencionMisaRepository;

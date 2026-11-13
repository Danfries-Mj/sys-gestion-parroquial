/**
 * Puerto de salida de auditoría (solo lectura).
 */
class AuditoriaRepository {
    async buscar(_specification) {
        throw new Error('AuditoriaRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('AuditoriaRepository.buscarPorId debe ser implementado');
    }
}

module.exports = AuditoriaRepository;

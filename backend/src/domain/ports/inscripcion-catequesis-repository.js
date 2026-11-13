/**
 * Puerto de salida de solicitudes de inscripción a catequesis.
 */
class InscripcionCatequesisRepository {
    async buscar(_specification) {
        throw new Error('InscripcionCatequesisRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('InscripcionCatequesisRepository.buscarPorId debe ser implementado');
    }

    async existeAprobada(_idLaico, _nivel) {
        throw new Error('InscripcionCatequesisRepository.existeAprobada debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('InscripcionCatequesisRepository.crear debe ser implementado');
    }

    async cambiarEstado(_id, _estado, _idRevisor) {
        throw new Error('InscripcionCatequesisRepository.cambiarEstado debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('InscripcionCatequesisRepository.eliminar debe ser implementado');
    }
}

module.exports = InscripcionCatequesisRepository;

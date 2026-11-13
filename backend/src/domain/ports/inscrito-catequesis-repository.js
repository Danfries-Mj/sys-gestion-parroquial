/**
 * Puerto de salida de inscritos en catequesis.
 */
class InscritoCatequesisRepository {
    async buscar(_specification) {
        throw new Error('InscritoCatequesisRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('InscritoCatequesisRepository.buscarPorId debe ser implementado');
    }

    /** Bloquea el inscrito hasta el fin de la transacción (concurrencia pesimista). */
    async buscarPorIdParaActualizar(_id) {
        throw new Error('InscritoCatequesisRepository.buscarPorIdParaActualizar debe ser implementado');
    }

    async buscarPendientePorCedula(_cedula, _nivel) {
        throw new Error('InscritoCatequesisRepository.buscarPendientePorCedula debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('InscritoCatequesisRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos) {
        throw new Error('InscritoCatequesisRepository.actualizar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('InscritoCatequesisRepository.eliminar debe ser implementado');
    }
}

module.exports = InscritoCatequesisRepository;

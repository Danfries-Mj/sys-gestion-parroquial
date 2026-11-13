/**
 * Puerto de salida de personas.
 */
class PersonaRepository {
    async listar() {
        throw new Error('PersonaRepository.listar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('PersonaRepository.buscarPorId debe ser implementado');
    }

    async buscarPorCedula(_cedula) {
        throw new Error('PersonaRepository.buscarPorCedula debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('PersonaRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos) {
        throw new Error('PersonaRepository.actualizar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('PersonaRepository.eliminar debe ser implementado');
    }
}

module.exports = PersonaRepository;

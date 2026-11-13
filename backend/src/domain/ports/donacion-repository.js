/**
 * Puerto de salida de donaciones.
 */
class DonacionRepository {
    async buscar(_specification) {
        throw new Error('DonacionRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('DonacionRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('DonacionRepository.crear debe ser implementado');
    }

    async cambiarEstado(_id, _estado, _idUsuarioAuditoria) {
        throw new Error('DonacionRepository.cambiarEstado debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('DonacionRepository.eliminar debe ser implementado');
    }
}

module.exports = DonacionRepository;

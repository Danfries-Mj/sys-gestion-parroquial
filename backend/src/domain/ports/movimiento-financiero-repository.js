/**
 * Puerto de salida de movimientos financieros.
 */
class MovimientoFinancieroRepository {
    async buscar(_specification) {
        throw new Error('MovimientoFinancieroRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('MovimientoFinancieroRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos, _idUsuarioAuditoria) {
        throw new Error('MovimientoFinancieroRepository.crear debe ser implementado');
    }

    async actualizar(_id, _datos, _idUsuarioAuditoria) {
        throw new Error('MovimientoFinancieroRepository.actualizar debe ser implementado');
    }

    async eliminar(_id, _idUsuarioAuditoria) {
        throw new Error('MovimientoFinancieroRepository.eliminar debe ser implementado');
    }
}

module.exports = MovimientoFinancieroRepository;

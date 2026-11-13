/**
 * Puerto de salida de solicitudes de sacramento.
 */
class SolicitudSacramentoRepository {
    async buscar(_specification) {
        throw new Error('SolicitudSacramentoRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('SolicitudSacramentoRepository.buscarPorId debe ser implementado');
    }

    async buscarPendientePorBeneficiario(_idPersona, _sacramento) {
        throw new Error('SolicitudSacramentoRepository.buscarPendientePorBeneficiario debe ser implementado');
    }

    async existeAtendidaPorCedula(_cedula, _sacramento) {
        throw new Error('SolicitudSacramentoRepository.existeAtendidaPorCedula debe ser implementado');
    }

    async crearConBeneficiarios(_datos, _beneficiarios) {
        throw new Error('SolicitudSacramentoRepository.crearConBeneficiarios debe ser implementado');
    }

    async asignar(_id, _datos) {
        throw new Error('SolicitudSacramentoRepository.asignar debe ser implementado');
    }

    async aprobar(_id) {
        throw new Error('SolicitudSacramentoRepository.aprobar debe ser implementado');
    }

    async rechazar(_id) {
        throw new Error('SolicitudSacramentoRepository.rechazar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('SolicitudSacramentoRepository.eliminar debe ser implementado');
    }
}

module.exports = SolicitudSacramentoRepository;

class ObtenerSolicitudSacramentoPorId {
    constructor(solicitudSacramentoRepository) {
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
    }

    execute(id) {
        return this.solicitudSacramentoRepository.buscarPorId(id);
    }
}

module.exports = ObtenerSolicitudSacramentoPorId;

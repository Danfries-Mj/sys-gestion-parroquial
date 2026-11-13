class EliminarSolicitudSacramento {
    constructor(solicitudSacramentoRepository) {
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
    }

    execute(id) {
        return this.solicitudSacramentoRepository.eliminar(id);
    }
}

module.exports = EliminarSolicitudSacramento;

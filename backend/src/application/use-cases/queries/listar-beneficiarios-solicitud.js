class ListarBeneficiariosSolicitud {
    constructor(beneficiarioSolicitudRepository) {
        this.beneficiarioSolicitudRepository = beneficiarioSolicitudRepository;
    }

    execute(idSolicitud) {
        return this.beneficiarioSolicitudRepository.listarPorSolicitud(idSolicitud);
    }
}

module.exports = ListarBeneficiariosSolicitud;

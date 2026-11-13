class EliminarBeneficiarioSolicitud {
    constructor(beneficiarioSolicitudRepository) {
        this.beneficiarioSolicitudRepository = beneficiarioSolicitudRepository;
    }

    execute(id) {
        return this.beneficiarioSolicitudRepository.eliminar(id);
    }
}

module.exports = EliminarBeneficiarioSolicitud;

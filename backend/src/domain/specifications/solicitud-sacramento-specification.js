class SolicitudSacramentoSpecification {
    constructor({ idUsuario, sacramento, sacramentos, estado, idCapilla } = {}) {
        this.idUsuario = idUsuario;
        this.sacramento = sacramento;
        this.sacramentos = sacramentos;
        this.estado = estado;
        this.idCapilla = idCapilla;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = SolicitudSacramentoSpecification;

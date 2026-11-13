class AuditoriaSpecification {
    constructor({ tablaAfectada, idUsuario } = {}) {
        this.tablaAfectada = tablaAfectada;
        this.idUsuario = idUsuario;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = AuditoriaSpecification;

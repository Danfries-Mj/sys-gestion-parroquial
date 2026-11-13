class DonacionSpecification {
    constructor({ idUsuario, estado, idCapillaTesorero, soloParroquiales } = {}) {
        this.idUsuario = idUsuario;
        this.estado = estado;
        this.idCapillaTesorero = idCapillaTesorero;
        this.soloParroquiales = soloParroquiales;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = DonacionSpecification;

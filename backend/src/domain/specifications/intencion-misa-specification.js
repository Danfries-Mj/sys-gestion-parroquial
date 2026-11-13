class IntencionMisaSpecification {
    constructor({ idUsuario, estado } = {}) {
        this.idUsuario = idUsuario;
        this.estado = estado;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = IntencionMisaSpecification;

class ComunicadoSpecification {
    constructor({ idCapilla, estado, incluirGenerales } = {}) {
        this.idCapilla = idCapilla;
        this.estado = estado;
        this.incluirGenerales = incluirGenerales;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = ComunicadoSpecification;

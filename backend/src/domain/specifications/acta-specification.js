class ActaSpecification {
    constructor({ idCapilla, idCapillaAlcance, tipo } = {}) {
        this.idCapilla = idCapilla;
        this.idCapillaAlcance = idCapillaAlcance;
        this.tipo = tipo;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = ActaSpecification;

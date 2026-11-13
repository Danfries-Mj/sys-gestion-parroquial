class EucaristiaSpecification {
    constructor({ idCapilla, diaSemana, estado } = {}) {
        this.idCapilla = idCapilla;
        this.diaSemana = diaSemana;
        this.estado = estado;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = EucaristiaSpecification;

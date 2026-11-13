class EventoSpecification {
    constructor({ idCapilla, tipoAmbito, estado } = {}) {
        this.idCapilla = idCapilla;
        this.tipoAmbito = tipoAmbito;
        this.estado = estado;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = EventoSpecification;

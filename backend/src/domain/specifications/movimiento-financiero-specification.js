class MovimientoFinancieroSpecification {
    constructor({ idFondo, tipo, fechaDesde, fechaHasta, aplicarAlcance, idCapillaAlcance } = {}) {
        this.idFondo = idFondo;
        this.tipo = tipo;
        this.fechaDesde = fechaDesde;
        this.fechaHasta = fechaHasta;
        // Alcance por capilla del usuario: los fondos (o movimientos, cierres)
        // parroquiales más los de su capilla. Se marca aparte porque una capilla
        // nula también es un alcance válido (solo lo parroquial).
        this.aplicarAlcance = aplicarAlcance;
        this.idCapillaAlcance = idCapillaAlcance;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = MovimientoFinancieroSpecification;

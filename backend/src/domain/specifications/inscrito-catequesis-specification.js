class InscritoCatequesisSpecification {
    constructor({ idCapilla, nivel, estado, nombre } = {}) {
        this.idCapilla = idCapilla;
        this.nivel = nivel;
        this.estado = estado;
        this.nombre = nombre;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = InscritoCatequesisSpecification;

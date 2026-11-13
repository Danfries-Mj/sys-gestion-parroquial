class InscripcionCatequesisSpecification {
    constructor({ idCapilla, nivel, estado, idLaico } = {}) {
        this.idCapilla = idCapilla;
        this.nivel = nivel;
        this.estado = estado;
        this.idLaico = idLaico;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = InscripcionCatequesisSpecification;

class CertificadoSpecification {
    constructor({ idPersona, tipo, estado } = {}) {
        this.idPersona = idPersona;
        this.tipo = tipo;
        this.estado = estado;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = CertificadoSpecification;

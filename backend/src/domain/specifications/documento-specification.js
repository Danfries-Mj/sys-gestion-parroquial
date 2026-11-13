class DocumentoSpecification {
    constructor({ idUsuario } = {}) {
        this.idUsuario = idUsuario;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = DocumentoSpecification;

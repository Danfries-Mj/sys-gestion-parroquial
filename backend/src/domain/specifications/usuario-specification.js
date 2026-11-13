class UsuarioSpecification {
    constructor({ rol, idCapilla, activo } = {}) {
        this.rol = rol;
        this.idCapilla = idCapilla;
        this.activo = activo;
    }

    hasFilters() {
        return Object.values(this).some(
            (value) => value !== undefined && value !== null && value !== ''
        );
    }
}

module.exports = UsuarioSpecification;

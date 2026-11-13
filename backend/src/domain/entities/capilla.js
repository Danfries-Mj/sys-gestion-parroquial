class Capilla {
    constructor({ idCapilla, nombre, direccion, telefono, activa }) {
        if (!Number.isInteger(idCapilla) || idCapilla <= 0) {
            throw new Error('ID de capilla inválido');
        }

        this.idCapilla = idCapilla;
        this.nombre = nombre;
        this.direccion = direccion;
        this.telefono = telefono;
        this.activa = activa;
        Object.freeze(this);
    }
}

module.exports = Capilla;

class Fondo {
    constructor({
        idFondo,
        nombre,
        descripcion,
        saldoActual,
        idCapilla,
        capillaNombre
    }) {
        if (!Number.isInteger(idFondo) || idFondo <= 0) {
            throw new Error('ID de fondo inválido');
        }

        this.idFondo = idFondo;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.saldoActual = saldoActual;
        this.idCapilla = idCapilla;
        this.capillaNombre = capillaNombre;
        Object.freeze(this);
    }
}

module.exports = Fondo;

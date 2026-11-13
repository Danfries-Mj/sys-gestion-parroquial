class MovimientoFinanciero {
    constructor({
        idMovimiento,
        tipo,
        categoria,
        descripcion,
        idFondo,
        monto,
        fecha,
        justificacion,
        registradoPor,
        fondoNombre,
        idCapilla
    }) {
        if (!Number.isInteger(idMovimiento) || idMovimiento <= 0) {
            throw new Error('ID de movimiento financiero inválido');
        }

        this.idMovimiento = idMovimiento;
        this.tipo = tipo;
        this.categoria = categoria;
        this.descripcion = descripcion;
        this.idFondo = idFondo;
        this.monto = monto;
        this.fecha = fecha;
        this.justificacion = justificacion;
        this.registradoPor = registradoPor;
        this.fondoNombre = fondoNombre;
        this.idCapilla = idCapilla;
        Object.freeze(this);
    }
}

module.exports = MovimientoFinanciero;

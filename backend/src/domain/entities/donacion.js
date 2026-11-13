class Donacion {
    constructor({
        idDonacion,
        idUsuario,
        idCapilla,
        fecha,
        monto,
        estado,
        idDocumento,
        idFondo,
        capillaNombre,
        donanteNombres,
        donanteApellidos,
        fondoNombre,
        fondoIdCapilla
    }) {
        if (!Number.isInteger(idDonacion) || idDonacion <= 0) {
            throw new Error('ID de donación inválido');
        }

        this.idDonacion = idDonacion;
        this.idUsuario = idUsuario;
        this.idCapilla = idCapilla;
        this.fecha = fecha;
        this.monto = monto;
        this.estado = estado;
        this.idDocumento = idDocumento;
        this.idFondo = idFondo;
        this.capillaNombre = capillaNombre;
        this.donanteNombres = donanteNombres;
        this.donanteApellidos = donanteApellidos;
        this.fondoNombre = fondoNombre;
        this.fondoIdCapilla = fondoIdCapilla;
        Object.freeze(this);
    }
}

module.exports = Donacion;

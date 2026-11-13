class InscripcionCatequesis {
    constructor({
        idInscripcion,
        idLaico,
        nivel,
        idCapilla,
        monto,
        pagoConfirmado,
        fechaSolicitud,
        estado,
        idRevisor,
        idDocumento,
        capillaNombre,
        laicoNombres,
        laicoApellidos,
        laicoCedula
    }) {
        if (!Number.isInteger(idInscripcion) || idInscripcion <= 0) {
            throw new Error('ID de inscripción de catequesis inválido');
        }

        this.idInscripcion = idInscripcion;
        this.idLaico = idLaico;
        this.nivel = nivel;
        this.idCapilla = idCapilla;
        this.monto = monto;
        this.pagoConfirmado = pagoConfirmado;
        this.fechaSolicitud = fechaSolicitud;
        this.estado = estado;
        this.idRevisor = idRevisor;
        this.idDocumento = idDocumento;
        this.capillaNombre = capillaNombre;
        this.laicoNombres = laicoNombres;
        this.laicoApellidos = laicoApellidos;
        this.laicoCedula = laicoCedula;
        Object.freeze(this);
    }
}

module.exports = InscripcionCatequesis;

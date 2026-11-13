class HistorialInscrito {
    constructor({
        idHistorial,
        idInscrito,
        comprobante,
        estadoAnterior,
        estadoNuevo,
        nota,
        fechaCambio
    }) {
        if (!Number.isInteger(idHistorial) || idHistorial <= 0) {
            throw new Error('ID de historial inválido');
        }

        this.idHistorial = idHistorial;
        this.idInscrito = idInscrito;
        this.comprobante = comprobante;
        this.estadoAnterior = estadoAnterior;
        this.estadoNuevo = estadoNuevo;
        this.nota = nota;
        this.fechaCambio = fechaCambio;
        Object.freeze(this);
    }
}

module.exports = HistorialInscrito;

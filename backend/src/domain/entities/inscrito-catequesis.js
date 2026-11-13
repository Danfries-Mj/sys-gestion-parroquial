class InscritoCatequesis {
    constructor({
        idInscrito,
        idInscripcion,
        cedula,
        nombres,
        nivel,
        idCapilla,
        idCatequista,
        fechaInscripcion,
        monto,
        comprobante,
        estado,
        capillaNombre,
        catequistaNombres,
        catequistaApellidos
    }) {
        if (!Number.isInteger(idInscrito) || idInscrito <= 0) {
            throw new Error('ID de inscrito inválido');
        }

        this.idInscrito = idInscrito;
        this.idInscripcion = idInscripcion;
        this.cedula = cedula;
        this.nombres = nombres;
        this.nivel = nivel;
        this.idCapilla = idCapilla;
        this.idCatequista = idCatequista;
        this.fechaInscripcion = fechaInscripcion;
        this.monto = monto;
        this.comprobante = comprobante;
        this.estado = estado;
        this.capillaNombre = capillaNombre;
        this.catequistaNombres = catequistaNombres;
        this.catequistaApellidos = catequistaApellidos;
        Object.freeze(this);
    }

    estaFinalizado() {
        return this.estado === 'Finalizado';
    }

    cambiaDeEstado(estadoNuevo) {
        return this.estado !== estadoNuevo;
    }
}

module.exports = InscritoCatequesis;

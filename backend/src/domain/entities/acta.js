class Acta {
    constructor({
        idActa,
        numero,
        titulo,
        tipo,
        idCapilla,
        lugar,
        descripcion,
        asistentes,
        fecha,
        proximaReunion,
        estado,
        creadoPor,
        capillaNombre
    }) {
        if (!Number.isInteger(idActa) || idActa <= 0) {
            throw new Error('ID de acta inválido');
        }

        this.idActa = idActa;
        this.numero = numero;
        this.titulo = titulo;
        this.tipo = tipo;
        this.idCapilla = idCapilla;
        this.lugar = lugar;
        this.descripcion = descripcion;
        this.asistentes = asistentes;
        this.fecha = fecha;
        this.proximaReunion = proximaReunion;
        this.estado = estado;
        this.creadoPor = creadoPor;
        this.capillaNombre = capillaNombre;
        Object.freeze(this);
    }
}

module.exports = Acta;

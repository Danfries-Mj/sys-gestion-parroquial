class Evento {
    constructor({
        idEvento,
        nombre,
        descripcion,
        tipoAmbito,
        categoria,
        idCapilla,
        fecha,
        horaInicio,
        horaFin,
        lugar,
        capacidad,
        estado,
        creadoPor,
        capillaNombre
    }) {
        if (!Number.isInteger(idEvento) || idEvento <= 0) {
            throw new Error('ID de evento inválido');
        }

        this.idEvento = idEvento;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.tipoAmbito = tipoAmbito;
        this.categoria = categoria;
        this.idCapilla = idCapilla;
        this.fecha = fecha;
        this.horaInicio = horaInicio;
        this.horaFin = horaFin;
        this.lugar = lugar;
        this.capacidad = capacidad;
        this.estado = estado;
        this.creadoPor = creadoPor;
        this.capillaNombre = capillaNombre;
        Object.freeze(this);
    }
}

module.exports = Evento;

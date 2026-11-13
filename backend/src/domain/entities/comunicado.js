class Comunicado {
    constructor({
        idComunicado,
        titulo,
        mensaje,
        idCapilla,
        estado,
        creadoPor,
        fechaCreacion,
        fechaPublicacion,
        capillaNombre
    }) {
        if (!Number.isInteger(idComunicado) || idComunicado <= 0) {
            throw new Error('ID de comunicado inválido');
        }

        this.idComunicado = idComunicado;
        this.titulo = titulo;
        this.mensaje = mensaje;
        this.idCapilla = idCapilla;
        this.estado = estado;
        this.creadoPor = creadoPor;
        this.fechaCreacion = fechaCreacion;
        this.fechaPublicacion = fechaPublicacion;
        this.capillaNombre = capillaNombre;
        Object.freeze(this);
    }
}

module.exports = Comunicado;

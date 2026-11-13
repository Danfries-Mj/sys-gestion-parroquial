class Notificacion {
    constructor({
        idNotificacion,
        idUsuario,
        titulo,
        mensaje,
        leida,
        fechaCreacion
    }) {
        if (!Number.isInteger(idNotificacion) || idNotificacion <= 0) {
            throw new Error('ID de notificación inválido');
        }

        this.idNotificacion = idNotificacion;
        this.idUsuario = idUsuario;
        this.titulo = titulo;
        this.mensaje = mensaje;
        this.leida = leida;
        this.fechaCreacion = fechaCreacion;
        Object.freeze(this);
    }
}

module.exports = Notificacion;

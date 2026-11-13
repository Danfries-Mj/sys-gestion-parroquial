class RegistroAuditoria {
    constructor({
        idAuditoria,
        idUsuario,
        accion,
        tablaAfectada,
        fecha,
        detalle
    }) {
        if (!Number.isInteger(idAuditoria) || idAuditoria <= 0) {
            throw new Error('ID de registro de auditoría inválido');
        }

        this.idAuditoria = idAuditoria;
        this.idUsuario = idUsuario;
        this.accion = accion;
        this.tablaAfectada = tablaAfectada;
        this.fecha = fecha;
        this.detalle = detalle;
        Object.freeze(this);
    }
}

module.exports = RegistroAuditoria;

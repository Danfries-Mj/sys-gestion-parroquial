class SolicitudSacramento {
    constructor({
        idSolicitud,
        idUsuario,
        sacramento,
        modalidad,
        idCapilla,
        idDocumento,
        fechaSolicitud,
        fechaAsignada,
        horaInicio,
        horaFin,
        estado,
        capillaNombre,
        solicitanteNombres,
        solicitanteApellidos,
        beneficiarios
    }) {
        if (!Number.isInteger(idSolicitud) || idSolicitud <= 0) {
            throw new Error('ID de solicitud inválido');
        }

        this.idSolicitud = idSolicitud;
        this.idUsuario = idUsuario;
        this.sacramento = sacramento;
        this.modalidad = modalidad;
        this.idCapilla = idCapilla;
        this.idDocumento = idDocumento;
        this.fechaSolicitud = fechaSolicitud;
        this.fechaAsignada = fechaAsignada;
        this.horaInicio = horaInicio;
        this.horaFin = horaFin;
        this.estado = estado;
        this.capillaNombre = capillaNombre;
        this.solicitanteNombres = solicitanteNombres;
        this.solicitanteApellidos = solicitanteApellidos;
        // Lista de BeneficiarioSolicitud cuando la consulta los trae (crear y buscar por id).
        this.beneficiarios = beneficiarios ? Object.freeze([...beneficiarios]) : undefined;
        Object.freeze(this);
    }
}

module.exports = SolicitudSacramento;

class Certificado {
    constructor({
        idCertificado,
        idPersona,
        tipo,
        idCapilla,
        estado,
        fechaSolicitud,
        fechaEmision,
        archivoUrl,
        archivoNombre,
        mimeType,
        capillaNombre,
        solicitanteNombres,
        solicitanteApellidos
    }) {
        if (!Number.isInteger(idCertificado) || idCertificado <= 0) {
            throw new Error('ID de certificado inválido');
        }

        this.idCertificado = idCertificado;
        this.idPersona = idPersona;
        this.tipo = tipo;
        this.idCapilla = idCapilla;
        this.estado = estado;
        this.fechaSolicitud = fechaSolicitud;
        this.fechaEmision = fechaEmision;
        this.archivoUrl = archivoUrl;
        this.archivoNombre = archivoNombre;
        this.mimeType = mimeType;
        this.capillaNombre = capillaNombre;
        this.solicitanteNombres = solicitanteNombres;
        this.solicitanteApellidos = solicitanteApellidos;
        Object.freeze(this);
    }

    estaEmitido() {
        return this.estado === 'Emitido';
    }
}

module.exports = Certificado;

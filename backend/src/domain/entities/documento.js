class Documento {
    constructor({
        idDocumento,
        idUsuario,
        tipo,
        archivoNombre,
        archivoUrl,
        mimeType,
        fechaSubida
    }) {
        if (!Number.isInteger(idDocumento) || idDocumento <= 0) {
            throw new Error('ID de documento inválido');
        }

        this.idDocumento = idDocumento;
        this.idUsuario = idUsuario;
        this.tipo = tipo;
        this.archivoNombre = archivoNombre;
        this.archivoUrl = archivoUrl;
        this.mimeType = mimeType;
        this.fechaSubida = fechaSubida;
        Object.freeze(this);
    }

    perteneceA(idUsuario) {
        return this.idUsuario === idUsuario;
    }
}

module.exports = Documento;

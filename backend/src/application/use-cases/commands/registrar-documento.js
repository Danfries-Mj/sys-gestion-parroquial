class RegistrarDocumento {
    constructor(documentoRepository) {
        this.documentoRepository = documentoRepository;
    }

    execute(datos, idUsuario) {
        return this.documentoRepository.crear({
            idUsuario,
            tipo: datos.tipo,
            archivoNombre: datos.archivoNombre,
            archivoUrl: datos.archivoUrl,
            mimeType: datos.mimeType
        });
    }
}

module.exports = RegistrarDocumento;

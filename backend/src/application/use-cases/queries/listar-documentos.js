const DocumentoSpecification = require('../../../domain/specifications/documento-specification');

class ListarDocumentos {
    constructor(documentoRepository) {
        this.documentoRepository = documentoRepository;
    }

    /** El Sacerdote ve todos los documentos; los demás, solo los suyos. */
    execute(usuarioActual) {
        const idUsuario = usuarioActual.rol !== 'Sacerdote' ? usuarioActual.id_usuario : undefined;
        return this.documentoRepository.buscar(new DocumentoSpecification({ idUsuario }));
    }
}

module.exports = ListarDocumentos;

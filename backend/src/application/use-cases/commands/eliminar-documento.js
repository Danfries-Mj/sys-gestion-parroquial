const { sinPermiso } = require('../../../domain/errors/sin-permiso');

class EliminarDocumento {
    constructor(documentoRepository) {
        this.documentoRepository = documentoRepository;
    }

    /** Solo el Sacerdote o el dueño pueden eliminarlo; se devuelve el documento eliminado. */
    async execute(id, usuarioActual) {
        const documento = await this.documentoRepository.buscarPorId(id);
        if (!documento) return null;

        if (usuarioActual.rol !== 'Sacerdote' && !documento.perteneceA(usuarioActual.id_usuario)) {
            throw sinPermiso('No tiene permisos para eliminar este documento');
        }

        await this.documentoRepository.eliminar(id);
        return documento;
    }
}

module.exports = EliminarDocumento;

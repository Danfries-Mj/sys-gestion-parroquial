/**
 * Puerto de salida de documentos (comprobantes y archivos adjuntos).
 */
class DocumentoRepository {
    async buscar(_specification) {
        throw new Error('DocumentoRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('DocumentoRepository.buscarPorId debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('DocumentoRepository.crear debe ser implementado');
    }

    async actualizarNombre(_id, _archivoNombre) {
        throw new Error('DocumentoRepository.actualizarNombre debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('DocumentoRepository.eliminar debe ser implementado');
    }
}

module.exports = DocumentoRepository;

const { sinPermiso } = require('../../../domain/errors/sin-permiso');

// Roles que validan comprobantes de pago y por eso pueden ver documentos ajenos.
const ROLES_QUE_VALIDAN = Object.freeze(['Tesorero', 'Sacerdote', 'Catequista', 'Coordinador']);

class ObtenerDocumentoPorId {
    constructor(documentoRepository) {
        this.documentoRepository = documentoRepository;
    }

    async execute(id, usuarioActual) {
        const documento = await this.documentoRepository.buscarPorId(id);
        if (!documento) return null;

        if (!documento.perteneceA(usuarioActual.id_usuario) && !ROLES_QUE_VALIDAN.includes(usuarioActual.rol)) {
            throw sinPermiso('No tiene permisos para ver este documento');
        }

        return documento;
    }
}

module.exports = ObtenerDocumentoPorId;

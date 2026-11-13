/**
 * DTO de salida de documento.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class DocumentoResponseDto {
    constructor(documento) {
        const campos = {
            id_documento: documento.idDocumento,
            id_usuario: documento.idUsuario,
            tipo: documento.tipo,
            archivo_nombre: documento.archivoNombre,
            archivo_url: documento.archivoUrl,
            mime_type: documento.mimeType,
            fecha_subida: documento.fechaSubida
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = DocumentoResponseDto;

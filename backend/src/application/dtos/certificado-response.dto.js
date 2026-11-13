/**
 * DTO de salida de certificado.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class CertificadoResponseDto {
    constructor(certificado) {
        const campos = {
            id_certificado: certificado.idCertificado,
            id_persona: certificado.idPersona,
            tipo: certificado.tipo,
            id_capilla: certificado.idCapilla,
            estado: certificado.estado,
            fecha_solicitud: certificado.fechaSolicitud,
            fecha_emision: certificado.fechaEmision,
            archivo_url: certificado.archivoUrl,
            archivo_nombre: certificado.archivoNombre,
            mime_type: certificado.mimeType,
            capilla_nombre: certificado.capillaNombre,
            solicitante_nombres: certificado.solicitanteNombres,
            solicitante_apellidos: certificado.solicitanteApellidos
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = CertificadoResponseDto;

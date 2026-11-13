/**
 * DTO de salida de beneficiario.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class BeneficiarioSolicitudResponseDto {
    constructor(beneficiarioSolicitud) {
        const campos = {
            id_beneficiario: beneficiarioSolicitud.idBeneficiario,
            id_solicitud: beneficiarioSolicitud.idSolicitud,
            rol_beneficiario: beneficiarioSolicitud.rolBeneficiario,
            nombres: beneficiarioSolicitud.nombres,
            apellidos: beneficiarioSolicitud.apellidos,
            cedula: beneficiarioSolicitud.cedula,
            id_persona: beneficiarioSolicitud.idPersona,
            telefono: beneficiarioSolicitud.telefono
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = BeneficiarioSolicitudResponseDto;

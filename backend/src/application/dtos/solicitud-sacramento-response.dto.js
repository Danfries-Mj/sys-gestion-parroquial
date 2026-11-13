const { toResponseDtoList: beneficiariosToDto } = require('../mappers/beneficiario-solicitud.mapper');

/**
 * DTO de salida de solicitud.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class SolicitudSacramentoResponseDto {
    constructor(solicitudSacramento) {
        const campos = {
            id_solicitud: solicitudSacramento.idSolicitud,
            id_usuario: solicitudSacramento.idUsuario,
            sacramento: solicitudSacramento.sacramento,
            modalidad: solicitudSacramento.modalidad,
            id_capilla: solicitudSacramento.idCapilla,
            id_documento: solicitudSacramento.idDocumento,
            fecha_solicitud: solicitudSacramento.fechaSolicitud,
            fecha_asignada: solicitudSacramento.fechaAsignada,
            hora_inicio: solicitudSacramento.horaInicio,
            hora_fin: solicitudSacramento.horaFin,
            estado: solicitudSacramento.estado,
            capilla_nombre: solicitudSacramento.capillaNombre,
            solicitante_nombres: solicitudSacramento.solicitanteNombres,
            solicitante_apellidos: solicitudSacramento.solicitanteApellidos,
            beneficiarios: solicitudSacramento.beneficiarios && beneficiariosToDto(solicitudSacramento.beneficiarios)
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = SolicitudSacramentoResponseDto;

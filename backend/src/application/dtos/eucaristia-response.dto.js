/**
 * DTO de salida de eucaristía.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class EucaristiaResponseDto {
    constructor(eucaristia) {
        const campos = {
            id_eucaristia: eucaristia.idEucaristia,
            id_capilla: eucaristia.idCapilla,
            dia_semana: eucaristia.diaSemana,
            fecha: eucaristia.fecha,
            hora_inicio: eucaristia.horaInicio,
            hora_fin: eucaristia.horaFin,
            id_sacerdote: eucaristia.idSacerdote,
            estado: eucaristia.estado,
            id_solicitud: eucaristia.idSolicitud,
            id_evento: eucaristia.idEvento,
            capilla_nombre: eucaristia.capillaNombre,
            sacerdote_nombres: eucaristia.sacerdoteNombres,
            sacerdote_apellidos: eucaristia.sacerdoteApellidos
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = EucaristiaResponseDto;

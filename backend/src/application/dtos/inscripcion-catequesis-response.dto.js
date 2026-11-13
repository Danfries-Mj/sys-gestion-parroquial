/**
 * DTO de salida de inscripción de catequesis.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class InscripcionCatequesisResponseDto {
    constructor(inscripcionCatequesis) {
        const campos = {
            id_inscripcion: inscripcionCatequesis.idInscripcion,
            id_laico: inscripcionCatequesis.idLaico,
            nivel: inscripcionCatequesis.nivel,
            id_capilla: inscripcionCatequesis.idCapilla,
            monto: inscripcionCatequesis.monto,
            pago_confirmado: inscripcionCatequesis.pagoConfirmado,
            fecha_solicitud: inscripcionCatequesis.fechaSolicitud,
            estado: inscripcionCatequesis.estado,
            id_revisor: inscripcionCatequesis.idRevisor,
            id_documento: inscripcionCatequesis.idDocumento,
            capilla_nombre: inscripcionCatequesis.capillaNombre,
            laico_nombres: inscripcionCatequesis.laicoNombres,
            laico_apellidos: inscripcionCatequesis.laicoApellidos,
            laico_cedula: inscripcionCatequesis.laicoCedula
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = InscripcionCatequesisResponseDto;

/**
 * DTO de salida de intención de misa.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class IntencionMisaResponseDto {
    constructor(intencionMisa) {
        const campos = {
            id_intencion: intencionMisa.idIntencion,
            id_usuario: intencionMisa.idUsuario,
            nombre_mencionar: intencionMisa.nombreMencionar,
            tipo: intencionMisa.tipo,
            fecha_deseada: intencionMisa.fechaDeseada,
            id_eucaristia: intencionMisa.idEucaristia,
            estado: intencionMisa.estado,
            solicitante_nombres: intencionMisa.solicitanteNombres,
            solicitante_apellidos: intencionMisa.solicitanteApellidos,
            id_capilla: intencionMisa.idCapilla
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = IntencionMisaResponseDto;

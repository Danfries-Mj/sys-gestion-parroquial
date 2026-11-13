/**
 * DTO de salida de inscrito.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class InscritoCatequesisResponseDto {
    constructor(inscritoCatequesis) {
        const campos = {
            id_inscrito: inscritoCatequesis.idInscrito,
            id_inscripcion: inscritoCatequesis.idInscripcion,
            cedula: inscritoCatequesis.cedula,
            nombres: inscritoCatequesis.nombres,
            nivel: inscritoCatequesis.nivel,
            id_capilla: inscritoCatequesis.idCapilla,
            id_catequista: inscritoCatequesis.idCatequista,
            fecha_inscripcion: inscritoCatequesis.fechaInscripcion,
            monto: inscritoCatequesis.monto,
            comprobante: inscritoCatequesis.comprobante,
            estado: inscritoCatequesis.estado,
            capilla_nombre: inscritoCatequesis.capillaNombre,
            catequista_nombres: inscritoCatequesis.catequistaNombres,
            catequista_apellidos: inscritoCatequesis.catequistaApellidos
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = InscritoCatequesisResponseDto;

/**
 * DTO de salida de donación.
 *
 * Conserva los nombres de campo que consume el frontend (snake_case) y solo
 * incluye los campos que trae la consulta (las vistas traen más columnas que
 * las funciones fn_*).
 */
class DonacionResponseDto {
    constructor(donacion) {
        const campos = {
            id_donacion: donacion.idDonacion,
            id_usuario: donacion.idUsuario,
            id_capilla: donacion.idCapilla,
            fecha: donacion.fecha,
            monto: donacion.monto,
            estado: donacion.estado,
            id_documento: donacion.idDocumento,
            id_fondo: donacion.idFondo,
            capilla_nombre: donacion.capillaNombre,
            donante_nombres: donacion.donanteNombres,
            donante_apellidos: donacion.donanteApellidos,
            fondo_nombre: donacion.fondoNombre,
            fondo_id_capilla: donacion.fondoIdCapilla
        };

        for (const [campo, valor] of Object.entries(campos)) {
            if (valor !== undefined) {
                this[campo] = valor;
            }
        }
    }
}

module.exports = DonacionResponseDto;

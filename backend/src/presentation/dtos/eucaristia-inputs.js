const validarEsquema = require('../validation/validar-esquema');
const { esAnteriorAHoy, esHoy, esFutura, horaYaPaso } = require('../validation/fechas');

/**
 * Mismas comprobaciones, en el mismo orden, que hacía el controlador original
 * antes de llamar al servicio.
 */
const esquema = Object.freeze({
    campos: ['id_capilla', 'dia_semana', 'fecha', 'hora_inicio', 'hora_fin', 'id_sacerdote', 'estado'],
    obligatorios: ['id_capilla', 'dia_semana', 'fecha', 'hora_inicio', 'hora_fin'],
    mensajeObligatorios: 'Los campos id_capilla, dia_semana, fecha, hora_inicio y hora_fin son obligatorios',
    reglas: [{
        campo: 'fecha',
        valida: (d) => !esAnteriorAHoy(d.fecha),
        mensaje: 'La fecha de la eucaristía no puede ser anterior a la fecha actual'
    }, {
        campo: 'hora_inicio',
        valida: (d) => !(esHoy(d.fecha) && horaYaPaso(d.hora_inicio)),
        mensaje: 'La hora de la eucaristía debe ser posterior a la hora actual'
    }, {
        campo: 'hora_inicio',
        valida: (d) => d.hora_inicio < d.hora_fin,
        mensaje: 'La hora de inicio debe ser anterior a la hora de fin'
    }, {
        // No tiene sentido marcar como 'Realizada' una misa que todavía no ha ocurrido.
        campo: 'estado',
        valida: (d) => !(d.estado === 'Realizada' &&
            (esFutura(d.fecha) || (esHoy(d.fecha) && !horaYaPaso(d.hora_inicio)))),
        mensaje: 'No se puede marcar como Realizada una misa cuya fecha u hora todavía no ha ocurrido'
    }]
});

function toEucaristiaInput(body) {
    const datos = validarEsquema(body, esquema);

    return Object.freeze({
        idCapilla: datos.id_capilla,
        diaSemana: datos.dia_semana,
        fecha: datos.fecha,
        horaInicio: datos.hora_inicio,
        horaFin: datos.hora_fin,
        idSacerdote: datos.id_sacerdote,
        estado: datos.estado
    });
}

module.exports = { toEucaristiaInput };

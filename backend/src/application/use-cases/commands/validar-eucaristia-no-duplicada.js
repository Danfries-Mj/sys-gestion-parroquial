const ErrorDuplicado = require('../../../domain/errors/error-duplicado');

const MENSAJE_DUPLICADA = 'Ya existe un horario de misa activo para esa capilla, día y hora';

/** Regla compartida por crear y actualizar un horario de misa. */
async function validarEucaristiaNoDuplicada(eucaristiaRepository, datos, idExcluir) {
    const duplicada = await eucaristiaRepository.buscarDuplicada(
        datos.idCapilla, datos.diaSemana, datos.horaInicio, idExcluir
    );

    if (duplicada) {
        throw new ErrorDuplicado(MENSAJE_DUPLICADA);
    }
}

/** Datos a guardar; el estado por defecto es 'Programada'. */
function datosEucaristia(datos) {
    return {
        idCapilla: datos.idCapilla,
        diaSemana: datos.diaSemana,
        fecha: datos.fecha,
        horaInicio: datos.horaInicio,
        horaFin: datos.horaFin,
        idSacerdote: datos.idSacerdote,
        estado: datos.estado || 'Programada'
    };
}

module.exports = { validarEucaristiaNoDuplicada, datosEucaristia };

const ErrorNegocio = require('../../domain/errors/error-negocio');

/**
 * Agrega a un error de dominio el mensaje general de la operación
 * ("Error al crear usuario"), que es el que hoy muestra el frontend en
 * `mensaje`; el detalle del dominio viaja en `error`.
 *
 * `tipos` indica qué clases de error reciben el contexto (coincidencia exacta de
 * clase). Por defecto solo ErrorNegocio (400): así cada controlador conserva la
 * forma de respuesta que tenía cada operación en el sistema original.
 */
function conContexto(error, mensaje, tipos = [ErrorNegocio]) {
    if (tipos.includes(error.constructor) && error.contexto === undefined) {
        error.contexto = mensaje;
    }
    return error;
}

module.exports = conContexto;

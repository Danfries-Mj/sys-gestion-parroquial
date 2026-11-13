const ErrorNegocio = require('./error-negocio');

const CODIGO_SIN_PERMISO = 'SIN_PERMISO';

/**
 * Regla de alcance incumplida (por ejemplo, un Coordinador que intenta gestionar
 * datos de otra capilla). Es un ErrorNegocio (400), la clase base de la Clase 6:
 * no se agrega un subtipo nuevo a la jerarquía; solo se marca con un código para
 * que la presentación pueda distinguirlo si lo necesita.
 */
function sinPermiso(mensaje) {
    const error = new ErrorNegocio(mensaje);
    error.codigo = CODIGO_SIN_PERMISO;
    return error;
}

const esSinPermiso = (error) => error instanceof ErrorNegocio && error.codigo === CODIGO_SIN_PERMISO;

module.exports = { sinPermiso, esSinPermiso };

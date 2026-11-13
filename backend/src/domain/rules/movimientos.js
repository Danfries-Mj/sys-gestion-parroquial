const ErrorNegocio = require('../errors/error-negocio');

const TIPOS_MOVIMIENTO = Object.freeze(['Ingreso', 'Egreso']);

function validarTipoMovimiento(tipo) {
    if (!TIPOS_MOVIMIENTO.includes(tipo)) {
        throw new ErrorNegocio(`Tipo inválido. Tipos permitidos: ${TIPOS_MOVIMIENTO.join(', ')}`);
    }
}

module.exports = { TIPOS_MOVIMIENTO, validarTipoMovimiento };

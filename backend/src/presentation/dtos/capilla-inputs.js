const validarEsquema = require('../validation/validar-esquema');

const esquemaCrear = Object.freeze({
    campos: ['nombre', 'direccion', 'telefono'],
    obligatorios: ['nombre'],
    mensajeObligatorios: 'El nombre es obligatorio'
});

const esquemaActualizar = Object.freeze({
    campos: ['nombre', 'direccion', 'telefono', 'activa'],
    obligatorios: ['nombre'],
    mensajeObligatorios: 'El nombre es obligatorio'
});

function toCrearCapillaInput(body) {
    return validarEsquema(body, esquemaCrear);
}

function toActualizarCapillaInput(body) {
    return validarEsquema(body, esquemaActualizar);
}

module.exports = { toCrearCapillaInput, toActualizarCapillaInput };

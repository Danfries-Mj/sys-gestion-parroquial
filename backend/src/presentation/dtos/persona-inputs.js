const validarEsquema = require('../validation/validar-esquema');

// Registrar no tiene obligatorios en la capa HTTP: las reglas de cédula y nombres
// son del dominio (Persona.validarNueva) y responden con su propio mensaje.
const esquemaRegistrar = Object.freeze({
    campos: ['cedula', 'nombres', 'apellidos', 'telefono'],
    obligatorios: [],
    mensajeObligatorios: ''
});

const esquemaActualizar = Object.freeze({
    campos: ['nombres', 'apellidos', 'telefono'],
    obligatorios: ['nombres', 'apellidos'],
    mensajeObligatorios: 'Los campos nombres y apellidos son obligatorios'
});

function toRegistrarPersonaInput(body) {
    return validarEsquema(body, esquemaRegistrar);
}

function toActualizarPersonaInput(body) {
    return validarEsquema(body, esquemaActualizar);
}

module.exports = { toRegistrarPersonaInput, toActualizarPersonaInput };

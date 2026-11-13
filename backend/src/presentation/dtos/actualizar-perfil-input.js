const validarEsquema = require('../validation/validar-esquema');

const esquema = Object.freeze({
    campos: ['nombres', 'apellidos', 'telefono', 'correo', 'contrasena', 'contrasenaActual'],
    obligatorios: ['nombres', 'apellidos', 'correo'],
    mensajeObligatorios: 'Los campos nombres, apellidos y correo son obligatorios',
    reglas: [{
        campo: 'contrasenaActual',
        valida: (datos) => !(datos.contrasena && !datos.contrasenaActual),
        mensaje: 'Debe ingresar su contraseña actual para cambiar la contraseña'
    }]
});

function toActualizarPerfilInput(body) {
    return validarEsquema(body, esquema);
}

module.exports = toActualizarPerfilInput;

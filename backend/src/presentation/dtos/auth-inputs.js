const validarEsquema = require('../validation/validar-esquema');
const { cedulaValida } = require('../../utils/validators');

const esquemaLogin = Object.freeze({
    campos: ['correo', 'contrasena'],
    obligatorios: ['correo', 'contrasena'],
    mensajeObligatorios: 'Los campos correo y contrasena son obligatorios'
});

const esquemaRegistro = Object.freeze({
    campos: ['cedula', 'nombres', 'apellidos', 'telefono', 'correo', 'contrasena', 'id_capilla'],
    obligatorios: ['cedula', 'nombres', 'apellidos', 'correo', 'contrasena'],
    mensajeObligatorios: 'Los campos cedula, nombres, apellidos, correo y contrasena son obligatorios',
    reglas: [{
        campo: 'cedula',
        valida: (datos) => cedulaValida(datos.cedula),
        mensaje: 'La cédula ingresada no es válida'
    }]
});

const esquemaOlvide = Object.freeze({
    campos: ['correo'],
    obligatorios: ['correo'],
    mensajeObligatorios: 'El campo correo es obligatorio'
});

const esquemaRestablecer = Object.freeze({
    campos: ['correo', 'codigo', 'contrasena'],
    obligatorios: ['correo', 'codigo', 'contrasena'],
    mensajeObligatorios: 'Los campos correo, codigo y contrasena son obligatorios'
});

function toLoginInput(body) {
    return validarEsquema(body, esquemaLogin);
}

function toRegistroInput(body) {
    const datos = validarEsquema(body, esquemaRegistro);

    return Object.freeze({
        cedula: datos.cedula,
        nombres: datos.nombres,
        apellidos: datos.apellidos,
        telefono: datos.telefono,
        correo: datos.correo,
        contrasena: datos.contrasena,
        idCapilla: datos.id_capilla
    });
}

function toOlvideInput(body) {
    return validarEsquema(body, esquemaOlvide);
}

function toRestablecerInput(body) {
    return validarEsquema(body, esquemaRestablecer);
}

module.exports = { toLoginInput, toRegistroInput, toOlvideInput, toRestablecerInput };

const validarEsquema = require('../validation/validar-esquema');
const { cedulaValida } = require('../../utils/validators');

const esquema = Object.freeze({
    campos: ['cedula', 'nombres', 'apellidos', 'telefono', 'correo', 'contrasena', 'rol', 'id_capilla'],
    obligatorios: ['cedula', 'nombres', 'apellidos', 'correo', 'contrasena', 'rol'],
    mensajeObligatorios: 'Los campos cedula, nombres, apellidos, correo, contrasena y rol son obligatorios',
    reglas: [{
        campo: 'cedula',
        valida: (datos) => cedulaValida(datos.cedula),
        mensaje: 'La cédula ingresada no es válida'
    }]
});

function toCrearUsuarioInput(body) {
    const datos = validarEsquema(body, esquema);

    return Object.freeze({
        cedula: datos.cedula,
        nombres: datos.nombres,
        apellidos: datos.apellidos,
        telefono: datos.telefono,
        correo: datos.correo,
        contrasena: datos.contrasena,
        rol: datos.rol,
        idCapilla: datos.id_capilla
    });
}

module.exports = toCrearUsuarioInput;

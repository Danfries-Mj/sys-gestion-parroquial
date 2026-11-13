const validarEsquema = require('../validation/validar-esquema');

const esquema = Object.freeze({
    campos: ['rol', 'id_capilla', 'activo'],
    obligatorios: ['rol'],
    mensajeObligatorios: 'El campo rol es obligatorio'
});

function toActualizarUsuarioInput(body) {
    const datos = validarEsquema(body, esquema);

    return Object.freeze({
        rol: datos.rol,
        idCapilla: datos.id_capilla,
        activo: datos.activo
    });
}

module.exports = toActualizarUsuarioInput;

const ErrorNegocio = require('../errors/error-negocio');

function validarFortalezaContrasena(contrasena) {
    const errores = [];
    if (contrasena.length < 8) errores.push('mínimo 8 caracteres');
    if (!/[A-Z]/.test(contrasena)) errores.push('una mayúscula');
    if (!/[a-z]/.test(contrasena)) errores.push('una minúscula');
    if (!/\d/.test(contrasena)) errores.push('un número');
    if (!/[^A-Za-z0-9]/.test(contrasena)) errores.push('un carácter especial');
    if (errores.length > 0) {
        throw new ErrorNegocio(`La contraseña debe tener: ${errores.join(', ')}`);
    }
}

module.exports = validarFortalezaContrasena;

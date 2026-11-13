const ErrorNegocio = require('../errors/error-negocio');

// La catequesis tiene solo dos niveles.
const NIVELES_VALIDOS = Object.freeze(['Primera Comunion', 'Confirmacion']);

// Certificados que debe tener emitidos la persona antes de quedar Activa en cada nivel.
const CERTIFICADOS_REQUERIDOS = Object.freeze({
    'Primera Comunion': Object.freeze(['Bautismo']),
    'Confirmacion': Object.freeze(['Bautismo', 'Primera Comunion'])
});

function validarNivel(nivel) {
    if (!NIVELES_VALIDOS.includes(nivel)) {
        throw new ErrorNegocio(`Nivel inválido. Niveles permitidos: ${NIVELES_VALIDOS.join(', ')}`);
    }
}

module.exports = { NIVELES_VALIDOS, CERTIFICADOS_REQUERIDOS, validarNivel };

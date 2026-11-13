const InputError = require('../errors/input-error');

function contractErrorHandler(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof InputError) {
        return res.status(400).json({
            mensaje: error.details[0].message
        });
    }

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            mensaje: 'El cuerpo de la petición no es un JSON válido',
            error: 'INVALID_JSON'
        });
    }

    if (error.type === 'entity.too.large') {
        return res.status(413).json({
            mensaje: 'El cuerpo de la petición supera el tamaño permitido',
            error: 'PAYLOAD_TOO_LARGE'
        });
    }

    return next(error);
}

module.exports = contractErrorHandler;

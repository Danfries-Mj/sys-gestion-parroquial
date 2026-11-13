const { log } = require('../../infrastructure/observability/trace');

function errorHandler(error, _req, res, _next) {
    const status = error.status || 500;
    log('http_error', { status, error: error.message });

    if (status === 500) {
        console.error(error);
        return res.status(500).json({ mensaje: 'Error interno del servidor' });
    }

    if (error.contexto) {
        return res.status(status).json({ mensaje: error.contexto, error: error.message });
    }

    res.status(status).json({ mensaje: error.message });
}

module.exports = errorHandler;

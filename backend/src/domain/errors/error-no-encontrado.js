const ErrorNegocio = require('./error-negocio');

class ErrorNoEncontrado extends ErrorNegocio {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'ErrorNoEncontrado';
        this.status = 404;
        this.codigo = 'ERROR_NO_ENCONTRADO';
    }
}

module.exports = ErrorNoEncontrado;

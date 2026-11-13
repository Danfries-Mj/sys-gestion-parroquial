const ErrorNegocio = require('./error-negocio');

class ErrorDuplicado extends ErrorNegocio {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'ErrorDuplicado';
        this.status = 409;
        this.codigo = 'ERROR_DUPLICADO';
    }
}

module.exports = ErrorDuplicado;

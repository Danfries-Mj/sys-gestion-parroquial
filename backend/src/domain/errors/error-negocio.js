class ErrorNegocio extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'ErrorNegocio';
        this.status = 400;
        this.codigo = 'ERROR_NEGOCIO';
    }
}

module.exports = ErrorNegocio;

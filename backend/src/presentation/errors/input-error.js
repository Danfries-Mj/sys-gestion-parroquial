class InputError extends Error {
    constructor(details) {
        super('Datos de entrada inválidos');
        this.name = 'InputError';
        this.details = details;
    }
}

module.exports = InputError;

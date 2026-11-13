/**
 * Puerto para emitir y verificar los tokens de sesión.
 */
class TokenService {
    generar(_usuario) {
        throw new Error('TokenService.generar debe ser implementado');
    }

    verificar(_token) {
        throw new Error('TokenService.verificar debe ser implementado');
    }
}

module.exports = TokenService;

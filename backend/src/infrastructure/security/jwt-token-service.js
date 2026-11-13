const jwt = require('jsonwebtoken');
const TokenService = require('../../domain/ports/token-service');

class JwtTokenService extends TokenService {
    constructor({ secret, expiresIn }) {
        super();
        this.secret = secret;
        this.expiresIn = expiresIn;
    }

    generar(usuario) {
        return jwt.sign({
            id_usuario: usuario.idUsuario,
            rol: usuario.rol,
            id_capilla: usuario.idCapilla,
            correo: usuario.correo
        }, this.secret, { expiresIn: this.expiresIn });
    }

    verificar(token) {
        return jwt.verify(token, this.secret);
    }
}

module.exports = JwtTokenService;

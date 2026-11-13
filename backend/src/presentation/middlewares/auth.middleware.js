const { jwtConfig } = require('../../config/jwt.config');
const JwtTokenService = require('../../infrastructure/security/jwt-token-service');

const tokenService = new JwtTokenService(jwtConfig);

const verificarToken = (req, res, next) => {
    const encabezado = req.headers['authorization'];

    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Token de autenticación no proporcionado' });
    }

    const token = encabezado.split(' ')[1];

    try {
        req.usuario = tokenService.verificar(token);
        next();
    } catch (error) {
        return res.status(401).json({ mensaje: 'Token inválido o expirado' });
    }
};

const autorizarRoles = (...rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ mensaje: 'No autenticado' });
        }

        if (!rolesPermitidos.includes(req.usuario.rol)) {
            return res.status(403).json({
                mensaje: 'No tiene permisos para realizar esta acción',
                rolesPermitidos,
                rolActual: req.usuario.rol
            });
        }

        next();
    };
};

module.exports = {
    verificarToken,
    autorizarRoles
};

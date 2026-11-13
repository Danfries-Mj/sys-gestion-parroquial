const express = require('express');

function createAuthRoutes(authController) {
    const router = express.Router();

    router.post('/login', authController.login);
    router.post('/registro', authController.registro);
    router.get('/cedula-disponible/:cedula', authController.cedulaDisponible);
    router.post('/olvide-contrasena', authController.olvideContrasena);
    router.post('/restablecer-contrasena', authController.restablecer);

    return router;
}

module.exports = createAuthRoutes;

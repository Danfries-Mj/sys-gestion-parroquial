const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createAuditoriaRoutes(auditoriaController) {
    const router = express.Router();

    router.use(verificarToken, autorizarRoles('Sacerdote'));

    router.get('/', auditoriaController.listar);
    router.get('/:id', auditoriaController.buscarPorId);

    return router;
}

module.exports = createAuditoriaRoutes;

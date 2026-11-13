const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createCapillaRoutes(capillaController) {
    const router = express.Router();

    router.get('/', capillaController.listar);
    router.get('/:id', capillaController.buscarPorId);
    router.post('/', verificarToken, autorizarRoles('Sacerdote'), capillaController.registrar);
    router.put('/:id', verificarToken, autorizarRoles('Sacerdote'), capillaController.editar);
    router.delete('/:id', verificarToken, autorizarRoles('Sacerdote'), capillaController.borrar);

    return router;
}

module.exports = createCapillaRoutes;

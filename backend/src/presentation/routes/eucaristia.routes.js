const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createEucaristiaRoutes(eucaristiaController) {
    const router = express.Router();

    router.get('/', eucaristiaController.listar);
    // Antes de '/:id': si no, Express interpreta "marcar-realizadas" como un :id.
    router.put('/marcar-realizadas', verificarToken, autorizarRoles('Sacerdote'), eucaristiaController.marcarRealizadas);
    router.get('/:id', eucaristiaController.buscarPorId);
    router.post('/', verificarToken, autorizarRoles('Sacerdote'), eucaristiaController.registrar);
    router.put('/:id', verificarToken, autorizarRoles('Sacerdote'), eucaristiaController.editar);
    router.delete('/:id', verificarToken, autorizarRoles('Sacerdote'), eucaristiaController.borrar);

    return router;
}

module.exports = createEucaristiaRoutes;

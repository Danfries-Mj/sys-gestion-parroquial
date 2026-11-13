const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createCierreMesRoutes(cierreMesController) {
    const router = express.Router();

    router.use(verificarToken, autorizarRoles('Tesorero', 'Sacerdote'));

    router.get('/', cierreMesController.listar);
    router.get('/:id', cierreMesController.buscarPorId);
    router.post('/', cierreMesController.registrar);
    router.delete('/:id', autorizarRoles('Sacerdote'), cierreMesController.borrar);

    return router;
}

module.exports = createCierreMesRoutes;

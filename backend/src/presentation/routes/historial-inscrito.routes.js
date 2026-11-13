const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createHistorialInscritoRoutes(controller) {
    const router = express.Router();

    router.use(verificarToken, autorizarRoles('Catequista', 'Coordinador', 'Sacerdote'));

    router.get('/inscrito/:idInscrito', controller.listarPorInscrito);
    router.get('/:id', controller.buscarPorId);
    router.post('/', controller.registrar);

    return router;
}

module.exports = createHistorialInscritoRoutes;

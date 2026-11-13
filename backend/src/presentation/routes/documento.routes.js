const express = require('express');
const { verificarToken } = require('../middlewares/auth.middleware');

function createDocumentoRoutes(controller) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/', controller.listar);
    router.get('/:id', controller.buscarPorId);
    router.post('/', controller.registrar);
    router.delete('/:id', controller.borrar);

    return router;
}

module.exports = createDocumentoRoutes;

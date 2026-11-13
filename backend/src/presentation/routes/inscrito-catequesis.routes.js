const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createInscritoCatequesisRoutes(controller) {
    const router = express.Router();

    router.use(verificarToken, autorizarRoles('Catequista', 'Coordinador', 'Sacerdote', 'Tesorero'));

    router.get('/', controller.listar);
    router.get('/:id', controller.buscarPorId);
    router.post('/', autorizarRoles('Catequista', 'Coordinador', 'Sacerdote'), controller.registrar);
    router.put('/:id', controller.editar);
    router.delete('/:id', autorizarRoles('Catequista', 'Coordinador', 'Sacerdote'), controller.borrar);

    return router;
}

module.exports = createInscritoCatequesisRoutes;

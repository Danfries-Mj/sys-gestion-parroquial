const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createInscripcionCatequesisRoutes(controller) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/', autorizarRoles('Laico', 'Catequista', 'Coordinador', 'Sacerdote', 'Tesorero'), controller.listar);
    router.get('/:id', autorizarRoles('Laico', 'Catequista', 'Coordinador', 'Sacerdote', 'Tesorero'), controller.buscarPorId);
    router.post('/', autorizarRoles('Laico', 'Catequista', 'Coordinador', 'Sacerdote'), controller.registrar);
    router.put('/:id/aprobar', autorizarRoles('Catequista', 'Coordinador', 'Sacerdote'), controller.aprobar);
    router.put('/:id/rechazar', autorizarRoles('Catequista', 'Coordinador', 'Sacerdote'), controller.rechazar);
    router.delete('/:id', autorizarRoles('Sacerdote'), controller.borrar);

    return router;
}

module.exports = createInscripcionCatequesisRoutes;

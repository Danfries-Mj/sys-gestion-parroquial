const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createSolicitudSacramentoRoutes(controller) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/', autorizarRoles('Laico', 'Sacerdote', 'Catequista'), controller.listar);
    router.get('/verificar-duplicada', autorizarRoles('Laico', 'Sacerdote', 'Catequista'), controller.verificarDuplicada);
    router.get('/:id', autorizarRoles('Laico', 'Sacerdote', 'Catequista'), controller.buscarPorId);
    router.post('/', autorizarRoles('Laico'), controller.registrar);
    router.put('/:id/asignar', autorizarRoles('Sacerdote'), controller.asignar);
    router.put('/:id/aprobar', autorizarRoles('Catequista'), controller.aprobar);
    router.put('/:id/rechazar', autorizarRoles('Sacerdote', 'Catequista'), controller.rechazar);
    router.delete('/:id', autorizarRoles('Sacerdote'), controller.borrar);

    return router;
}

module.exports = createSolicitudSacramentoRoutes;

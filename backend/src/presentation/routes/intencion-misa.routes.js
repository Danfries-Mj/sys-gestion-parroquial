const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createIntencionMisaRoutes(intencionMisaController) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/', autorizarRoles('Laico', 'Sacerdote'), intencionMisaController.listar);
    router.get('/:id', autorizarRoles('Laico', 'Sacerdote'), intencionMisaController.buscarPorId);
    router.post('/', autorizarRoles('Laico'), intencionMisaController.registrar);
    router.put('/:id/asignar', autorizarRoles('Sacerdote'), intencionMisaController.asignar);
    router.put('/:id/rechazar', autorizarRoles('Sacerdote'), intencionMisaController.rechazar);
    router.delete('/:id', autorizarRoles('Sacerdote'), intencionMisaController.borrar);

    return router;
}

module.exports = createIntencionMisaRoutes;

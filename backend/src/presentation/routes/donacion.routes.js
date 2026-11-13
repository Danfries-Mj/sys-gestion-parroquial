const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createDonacionRoutes(donacionController) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/', autorizarRoles('Laico', 'Tesorero', 'Sacerdote'), donacionController.listar);
    router.get('/:id', autorizarRoles('Laico', 'Tesorero', 'Sacerdote'), donacionController.buscarPorId);
    router.post('/', autorizarRoles('Laico'), donacionController.registrar);
    router.put('/:id/aprobar', autorizarRoles('Tesorero', 'Sacerdote'), donacionController.aprobar);
    router.put('/:id/rechazar', autorizarRoles('Tesorero', 'Sacerdote'), donacionController.rechazar);
    router.delete('/:id', autorizarRoles('Sacerdote'), donacionController.borrar);

    return router;
}

module.exports = createDonacionRoutes;

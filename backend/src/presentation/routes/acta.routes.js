const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createActaRoutes(actaController) {
    const router = express.Router();

    router.use(verificarToken, autorizarRoles('Coordinador', 'Tesorero', 'Sacerdote'));

    router.get('/', actaController.listar);
    router.get('/:id', actaController.buscarPorId);
    router.post('/', autorizarRoles('Coordinador', 'Sacerdote'), actaController.registrar);
    router.put('/:id', autorizarRoles('Coordinador', 'Sacerdote'), actaController.editar);
    router.delete('/:id', autorizarRoles('Sacerdote'), actaController.borrar);

    return router;
}

module.exports = createActaRoutes;

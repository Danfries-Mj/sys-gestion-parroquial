const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createEventoRoutes(eventoController) {
    const router = express.Router();

    router.get('/', eventoController.listar);
    router.get('/:id', eventoController.buscarPorId);
    router.post('/', verificarToken, autorizarRoles('Coordinador', 'Sacerdote'), eventoController.registrar);
    router.put('/:id', verificarToken, autorizarRoles('Coordinador', 'Sacerdote'), eventoController.editar);
    router.delete('/:id', verificarToken, autorizarRoles('Coordinador', 'Sacerdote'), eventoController.borrar);

    return router;
}

module.exports = createEventoRoutes;

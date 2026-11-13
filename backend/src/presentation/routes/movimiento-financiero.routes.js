const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createMovimientoFinancieroRoutes(movimientoFinancieroController) {
    const router = express.Router();

    router.use(verificarToken, autorizarRoles('Tesorero', 'Coordinador', 'Sacerdote'));

    router.get('/', movimientoFinancieroController.listar);
    router.get('/:id', movimientoFinancieroController.buscarPorId);
    router.post('/', movimientoFinancieroController.registrar);
    router.put('/:id', autorizarRoles('Tesorero', 'Sacerdote'), movimientoFinancieroController.editar);
    router.delete('/:id', autorizarRoles('Sacerdote'), movimientoFinancieroController.borrar);

    return router;
}

module.exports = createMovimientoFinancieroRoutes;

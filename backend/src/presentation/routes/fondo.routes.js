const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createFondoRoutes(fondoController) {
    const router = express.Router();

    router.use(verificarToken, autorizarRoles('Tesorero', 'Coordinador', 'Sacerdote'));

    router.get('/', fondoController.listar);
    router.get('/:id', fondoController.buscarPorId);
    router.post('/', autorizarRoles('Sacerdote'), fondoController.registrar);
    router.put('/:id', autorizarRoles('Sacerdote', 'Tesorero'), fondoController.editar);
    router.delete('/:id', autorizarRoles('Sacerdote'), fondoController.borrar);

    return router;
}

module.exports = createFondoRoutes;

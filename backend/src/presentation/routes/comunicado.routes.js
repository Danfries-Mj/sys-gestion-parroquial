const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

/** Ruta pública: comunicados enviados (inicio y página de avisos). */
function createComunicadoRoutes(comunicadoController) {
    const router = express.Router();
    router.get('/', comunicadoController.listarPublicos);
    return router;
}

/** Administración de comunicados (Coordinador y Sacerdote). */
function createComunicadoAdminRoutes(comunicadoController) {
    const router = express.Router();

    router.use(verificarToken, autorizarRoles('Coordinador', 'Sacerdote'));

    router.get('/', comunicadoController.listar);
    router.get('/:id', comunicadoController.buscarPorId);
    router.post('/', comunicadoController.registrar);
    router.put('/:id', comunicadoController.editar);
    router.delete('/:id', autorizarRoles('Sacerdote'), comunicadoController.borrar);

    return router;
}

module.exports = { createComunicadoRoutes, createComunicadoAdminRoutes };

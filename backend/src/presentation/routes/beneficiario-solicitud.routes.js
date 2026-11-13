const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createBeneficiarioSolicitudRoutes(controller) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/solicitud/:idSolicitud', controller.listarPorSolicitud);
    router.post('/', controller.registrar);
    router.delete('/:id', autorizarRoles('Sacerdote'), controller.borrar);

    return router;
}

module.exports = createBeneficiarioSolicitudRoutes;

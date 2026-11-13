const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createNotificacionRoutes(notificacionController) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/', notificacionController.listar);
    router.post('/enviar-miembros', autorizarRoles('Coordinador'), notificacionController.enviarMiembros);
    router.put('/leer-todas', notificacionController.marcarTodas);
    router.put('/:id/leer', notificacionController.marcarLeida);

    return router;
}

module.exports = createNotificacionRoutes;

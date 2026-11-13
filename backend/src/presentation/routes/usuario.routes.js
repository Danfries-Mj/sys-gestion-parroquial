const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createUsuarioRoutes(usuarioController) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/', autorizarRoles('Sacerdote', 'Coordinador'), usuarioController.listar);
    router.get('/cedula/:cedula', autorizarRoles('Laico', 'Sacerdote', 'Catequista', 'Coordinador'), usuarioController.buscarPorCedula);
    router.get('/:id', autorizarRoles('Sacerdote'), usuarioController.buscarPorId);
    router.post('/', autorizarRoles('Sacerdote'), usuarioController.registrar);
    router.put('/:id', autorizarRoles('Sacerdote'), usuarioController.editar);
    router.put('/:id/perfil', usuarioController.editarPerfilPropio);
    router.put('/:id/desactivar', autorizarRoles('Sacerdote'), usuarioController.desactivar);
    router.put('/:id/activar', autorizarRoles('Sacerdote'), usuarioController.activar);

    return router;
}

module.exports = createUsuarioRoutes;

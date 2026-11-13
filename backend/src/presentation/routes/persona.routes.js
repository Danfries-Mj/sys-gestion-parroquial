const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createPersonaRoutes(personaController) {
    const router = express.Router();

    router.use(verificarToken);

    // El Catequista y el Coordinador también buscan por cédula al registrar un nuevo
    // inscrito en catequesis (autocompletar datos y verificar su certificado prerrequisito).
    router.get('/cedula/:cedula', autorizarRoles('Laico', 'Sacerdote', 'Catequista', 'Coordinador'), personaController.buscarPorCedula);
    // Un Laico necesita poder registrar la persona (tercero) que inscribe a un sacramento
    // cuando esa cédula todavía no existe en el sistema (no tiene cuenta de usuario).
    router.post('/', personaController.registrar);

    router.use(autorizarRoles('Sacerdote'));

    router.get('/', personaController.listar);
    router.get('/:id', personaController.buscarPorId);
    router.put('/:id', personaController.editar);
    router.delete('/:id', personaController.borrar);

    return router;
}

module.exports = createPersonaRoutes;

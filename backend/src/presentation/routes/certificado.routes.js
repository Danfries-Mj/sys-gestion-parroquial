const express = require('express');
const { verificarToken, autorizarRoles } = require('../middlewares/auth.middleware');

function createCertificadoRoutes(controller) {
    const router = express.Router();

    router.use(verificarToken);

    router.get('/', autorizarRoles('Laico', 'Sacerdote', 'Catequista', 'Coordinador'), controller.listar);
    router.get('/verificar-prerequisito', autorizarRoles('Laico', 'Sacerdote', 'Catequista', 'Coordinador'), controller.verificarPrerequisito);
    router.get('/:id', autorizarRoles('Laico', 'Sacerdote'), controller.buscarPorId);
    // El Catequista y el Coordinador también pueden adjuntar el certificado prerrequisito al
    // registrar un nuevo inscrito en catequesis, cuando la persona todavía no lo tiene emitido.
    router.post('/', autorizarRoles('Laico', 'Sacerdote', 'Catequista', 'Coordinador'), controller.registrar);
    router.put('/:id/emitir', autorizarRoles('Sacerdote'), controller.emitir);
    router.put('/:id/rechazar', autorizarRoles('Sacerdote'), controller.rechazar);
    router.delete('/:id', autorizarRoles('Sacerdote'), controller.borrar);

    return router;
}

module.exports = createCertificadoRoutes;

const express = require('express');

/**
 * Público: lo usa la página "Sobre Nosotros". Solo expone conteos agregados,
 * nunca listados ni datos personales, así que no requiere sesión.
 */
function createEstadisticasRoutes(estadisticasController) {
    const router = express.Router();
    router.get('/publicas', estadisticasController.listarPublicas);
    return router;
}

module.exports = createEstadisticasRoutes;

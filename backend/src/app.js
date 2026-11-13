const express = require('express');
const cors = require('cors');
const { createContainer } = require('./main/container');
const createUsuarioRoutes = require('./presentation/routes/usuario.routes');
const createAuthRoutes = require('./presentation/routes/auth.routes');
const createCapillaRoutes = require('./presentation/routes/capilla.routes');
const createPersonaRoutes = require('./presentation/routes/persona.routes');
const createEucaristiaRoutes = require('./presentation/routes/eucaristia.routes');
const createEventoRoutes = require('./presentation/routes/evento.routes');
const createIntencionMisaRoutes = require('./presentation/routes/intencion-misa.routes');
const createInscripcionCatequesisRoutes = require('./presentation/routes/inscripcion-catequesis.routes');
const createInscritoCatequesisRoutes = require('./presentation/routes/inscrito-catequesis.routes');
const createHistorialInscritoRoutes = require('./presentation/routes/historial-inscrito.routes');
const createSolicitudSacramentoRoutes = require('./presentation/routes/solicitud-sacramento.routes');
const createBeneficiarioSolicitudRoutes = require('./presentation/routes/beneficiario-solicitud.routes');
const createCertificadoRoutes = require('./presentation/routes/certificado.routes');
const createDocumentoRoutes = require('./presentation/routes/documento.routes');
const createFondoRoutes = require('./presentation/routes/fondo.routes');
const createMovimientoFinancieroRoutes = require('./presentation/routes/movimiento-financiero.routes');
const createCierreMesRoutes = require('./presentation/routes/cierre-mes.routes');
const createDonacionRoutes = require('./presentation/routes/donacion.routes');
const { createComunicadoRoutes, createComunicadoAdminRoutes } = require('./presentation/routes/comunicado.routes');
const createNotificacionRoutes = require('./presentation/routes/notificacion.routes');
const createActaRoutes = require('./presentation/routes/acta.routes');
const createAuditoriaRoutes = require('./presentation/routes/auditoria.routes');
const createEstadisticasRoutes = require('./presentation/routes/estadisticas.routes');
const errorHandler = require('./presentation/middlewares/error-handler');
const contractErrorHandler = require('./presentation/middlewares/contract-error-handler');
const requestTrace = require('./presentation/http/middleware/request-trace');

function createApp(dataSource) {
    const app = express();

    const {
        usuarioController,
        authController,
        capillaController,
        personaController,
        eucaristiaController,
        eventoController,
        intencionMisaController,
        inscripcionCatequesisController,
        inscritoCatequesisController,
        historialInscritoController,
        solicitudSacramentoController,
        beneficiarioSolicitudController,
        certificadoController,
        documentoController,
        fondoController,
        movimientoFinancieroController,
        cierreMesController,
        donacionController,
        comunicadoController,
        notificacionController,
        actaController,
        auditoriaController,
        estadisticasController
    } = createContainer(dataSource);

    app.use(requestTrace);
    app.use(cors());
    app.use(express.json({ limit: '10mb' }));

    app.get('/', (req, res) => {
        res.json({
            mensaje: 'API REST del Sistema de Gestión Parroquial - Parroquia Nuestra Señora de Guadalupe',
            arquitectura: 'hexagonal: domain, application, infrastructure, presentation'
        });
    });

    app.use('/api/auth', createAuthRoutes(authController));
    app.use('/api/personas', createPersonaRoutes(personaController));
    app.use('/api/usuarios', createUsuarioRoutes(usuarioController));
    app.use('/api/capillas', createCapillaRoutes(capillaController));
    app.use('/api/eucaristias', createEucaristiaRoutes(eucaristiaController));
    app.use('/api/eventos', createEventoRoutes(eventoController));
    app.use('/api/actas', createActaRoutes(actaController));
    app.use('/api/inscripciones-catequesis', createInscripcionCatequesisRoutes(inscripcionCatequesisController));
    app.use('/api/inscritos-catequesis', createInscritoCatequesisRoutes(inscritoCatequesisController));
    app.use('/api/historial-inscrito', createHistorialInscritoRoutes(historialInscritoController));
    app.use('/api/fondos', createFondoRoutes(fondoController));
    app.use('/api/movimientos-financieros', createMovimientoFinancieroRoutes(movimientoFinancieroController));
    app.use('/api/cierres-mes', createCierreMesRoutes(cierreMesController));
    app.use('/api/donaciones', createDonacionRoutes(donacionController));
    app.use('/api/solicitudes-sacramento', createSolicitudSacramentoRoutes(solicitudSacramentoController));
    app.use('/api/beneficiarios-solicitud', createBeneficiarioSolicitudRoutes(beneficiarioSolicitudController));
    app.use('/api/intenciones-misa', createIntencionMisaRoutes(intencionMisaController));
    app.use('/api/certificados', createCertificadoRoutes(certificadoController));
    app.use('/api/documentos', createDocumentoRoutes(documentoController));
    app.use('/api/comunicados', createComunicadoRoutes(comunicadoController));
    app.use('/api/admin/comunicados', createComunicadoAdminRoutes(comunicadoController));
    app.use('/api/notificaciones', createNotificacionRoutes(notificacionController));
    app.use('/api/auditoria', createAuditoriaRoutes(auditoriaController));
    app.use('/api/estadisticas', createEstadisticasRoutes(estadisticasController));

    app.use(contractErrorHandler);
    app.use(errorHandler);

    return app;
}

module.exports = { createApp };

const { pool } = require('../database/connection');
const { jwtConfig } = require('../config/jwt.config');
const PostgresUsuarioRepository = require('../infrastructure/repositories/postgres-usuario-repository');
const PostgresPersonaRepository = require('../infrastructure/repositories/postgres-persona-repository');
const PostgresCapillaRepository = require('../infrastructure/repositories/postgres-capilla-repository');
const PostgresEucaristiaRepository = require('../infrastructure/repositories/postgres-eucaristia-repository');
const PostgresEventoRepository = require('../infrastructure/repositories/postgres-evento-repository');
const PostgresIntencionMisaRepository = require('../infrastructure/repositories/postgres-intencion-misa-repository');
const TypeOrmEventosTransaction = require('../infrastructure/transactions/typeorm-eventos-transaction');
const PostgresCertificadoRepository = require('../infrastructure/repositories/postgres-certificado-repository');
const PostgresInscripcionCatequesisRepository = require('../infrastructure/repositories/postgres-inscripcion-catequesis-repository');
const PostgresInscritoCatequesisRepository = require('../infrastructure/repositories/postgres-inscrito-catequesis-repository');
const PostgresHistorialInscritoRepository = require('../infrastructure/repositories/postgres-historial-inscrito-repository');
const PgInscritosTransaction = require('../infrastructure/transactions/pg-inscritos-transaction');
const PostgresSolicitudSacramentoRepository = require('../infrastructure/repositories/postgres-solicitud-sacramento-repository');
const PostgresBeneficiarioSolicitudRepository = require('../infrastructure/repositories/postgres-beneficiario-solicitud-repository');
const PostgresDocumentoRepository = require('../infrastructure/repositories/postgres-documento-repository');
const PdfkitCertificadoGenerator = require('../infrastructure/pdf/pdfkit-certificado-generator');
const { log } = require('../infrastructure/observability/trace');
const MemoryCache = require('../infrastructure/cache/memory-cache');
const BcryptHasher = require('../infrastructure/security/bcrypt-hasher');
const JwtTokenService = require('../infrastructure/security/jwt-token-service');
const { enviarCorreoRecuperacion } = require('../infrastructure/mail/enviar-correo-recuperacion');
const PostgresNotificacionRepository = require('../infrastructure/repositories/postgres-notificacion-repository');
const PostgresFondoRepository = require('../infrastructure/repositories/postgres-fondo-repository');
const PostgresMovimientoFinancieroRepository = require('../infrastructure/repositories/postgres-movimiento-financiero-repository');
const PostgresCierreMesRepository = require('../infrastructure/repositories/postgres-cierre-mes-repository');
const PostgresDonacionRepository = require('../infrastructure/repositories/postgres-donacion-repository');
const PostgresComunicadoRepository = require('../infrastructure/repositories/postgres-comunicado-repository');
const PostgresActaRepository = require('../infrastructure/repositories/postgres-acta-repository');
const PostgresAuditoriaRepository = require('../infrastructure/repositories/postgres-auditoria-repository');
const PostgresEstadisticasRepository = require('../infrastructure/repositories/postgres-estadisticas-repository');

const ListarUsuarios = require('../application/use-cases/queries/listar-usuarios');
const ObtenerUsuarioPorId = require('../application/use-cases/queries/obtener-usuario-por-id');
const ObtenerUsuarioPorCedula = require('../application/use-cases/queries/obtener-usuario-por-cedula');
const VerificarCedulaDisponible = require('../application/use-cases/queries/verificar-cedula-disponible');
const ListarCapillas = require('../application/use-cases/queries/listar-capillas');
const ObtenerCapillaPorId = require('../application/use-cases/queries/obtener-capilla-por-id');
const ListarPersonas = require('../application/use-cases/queries/listar-personas');
const ObtenerPersonaPorId = require('../application/use-cases/queries/obtener-persona-por-id');
const ObtenerPersonaPorCedula = require('../application/use-cases/queries/obtener-persona-por-cedula');
const ListarEucaristias = require('../application/use-cases/queries/listar-eucaristias');
const ObtenerEucaristiaPorId = require('../application/use-cases/queries/obtener-eucaristia-por-id');
const ListarEventos = require('../application/use-cases/queries/listar-eventos');
const ObtenerEventoPorId = require('../application/use-cases/queries/obtener-evento-por-id');
const ListarIntencionesMisa = require('../application/use-cases/queries/listar-intenciones-misa');
const ObtenerIntencionMisaPorId = require('../application/use-cases/queries/obtener-intencion-misa-por-id');
const ListarInscripcionesCatequesis = require('../application/use-cases/queries/listar-inscripciones-catequesis');
const ObtenerInscripcionCatequesisPorId = require('../application/use-cases/queries/obtener-inscripcion-catequesis-por-id');
const ListarInscritosCatequesis = require('../application/use-cases/queries/listar-inscritos-catequesis');
const ObtenerInscritoCatequesisPorId = require('../application/use-cases/queries/obtener-inscrito-catequesis-por-id');
const ListarHistorialInscrito = require('../application/use-cases/queries/listar-historial-inscrito');
const ObtenerHistorialInscritoPorId = require('../application/use-cases/queries/obtener-historial-inscrito-por-id');
const ListarSolicitudesSacramento = require('../application/use-cases/queries/listar-solicitudes-sacramento');
const ObtenerSolicitudSacramentoPorId = require('../application/use-cases/queries/obtener-solicitud-sacramento-por-id');
const VerificarSolicitudDuplicada = require('../application/use-cases/queries/verificar-solicitud-duplicada');
const ListarBeneficiariosSolicitud = require('../application/use-cases/queries/listar-beneficiarios-solicitud');
const ObtenerIdPersonaDeUsuario = require('../application/use-cases/queries/obtener-id-persona-de-usuario');
const ListarCertificados = require('../application/use-cases/queries/listar-certificados');
const ObtenerCertificadoPorId = require('../application/use-cases/queries/obtener-certificado-por-id');
const VerificarPrerequisitoCertificado = require('../application/use-cases/queries/verificar-prerequisito-certificado');
const ListarDocumentos = require('../application/use-cases/queries/listar-documentos');
const ObtenerDocumentoPorId = require('../application/use-cases/queries/obtener-documento-por-id');
const ListarNotificaciones = require('../application/use-cases/queries/listar-notificaciones');
const ListarFondos = require('../application/use-cases/queries/listar-fondos');
const ObtenerFondoPorId = require('../application/use-cases/queries/obtener-fondo-por-id');
const ListarMovimientosFinancieros = require('../application/use-cases/queries/listar-movimientos-financieros');
const ObtenerMovimientoFinancieroPorId = require('../application/use-cases/queries/obtener-movimiento-financiero-por-id');
const ListarCierresMes = require('../application/use-cases/queries/listar-cierres-mes');
const ObtenerCierreMesPorId = require('../application/use-cases/queries/obtener-cierre-mes-por-id');
const ListarDonaciones = require('../application/use-cases/queries/listar-donaciones');
const ObtenerDonacionPorId = require('../application/use-cases/queries/obtener-donacion-por-id');
const ListarComunicadosPublicos = require('../application/use-cases/queries/listar-comunicados-publicos');
const ListarComunicados = require('../application/use-cases/queries/listar-comunicados');
const ObtenerComunicadoPorId = require('../application/use-cases/queries/obtener-comunicado-por-id');
const ListarActas = require('../application/use-cases/queries/listar-actas');
const ObtenerActaPorId = require('../application/use-cases/queries/obtener-acta-por-id');
const ListarAuditoria = require('../application/use-cases/queries/listar-auditoria');
const ObtenerRegistroAuditoriaPorId = require('../application/use-cases/queries/obtener-registro-auditoria-por-id');
const ObtenerEstadisticasPublicas = require('../application/use-cases/queries/obtener-estadisticas-publicas');

const CrearUsuario = require('../application/use-cases/commands/crear-usuario');
const ActualizarUsuario = require('../application/use-cases/commands/actualizar-usuario');
const ActualizarPerfilUsuario = require('../application/use-cases/commands/actualizar-perfil-usuario');
const DesactivarUsuario = require('../application/use-cases/commands/desactivar-usuario');
const ActivarUsuario = require('../application/use-cases/commands/activar-usuario');
const IniciarSesion = require('../application/use-cases/commands/iniciar-sesion');
const RegistrarLaico = require('../application/use-cases/commands/registrar-laico');
const SolicitarRecuperacion = require('../application/use-cases/commands/solicitar-recuperacion');
const RestablecerContrasena = require('../application/use-cases/commands/restablecer-contrasena');
const CrearCapilla = require('../application/use-cases/commands/crear-capilla');
const ActualizarCapilla = require('../application/use-cases/commands/actualizar-capilla');
const EliminarCapilla = require('../application/use-cases/commands/eliminar-capilla');
const RegistrarPersona = require('../application/use-cases/commands/registrar-persona');
const ActualizarPersona = require('../application/use-cases/commands/actualizar-persona');
const EliminarPersona = require('../application/use-cases/commands/eliminar-persona');
const CrearEucaristia = require('../application/use-cases/commands/crear-eucaristia');
const ActualizarEucaristia = require('../application/use-cases/commands/actualizar-eucaristia');
const MarcarEucaristiasRealizadas = require('../application/use-cases/commands/marcar-eucaristias-realizadas');
const EliminarEucaristia = require('../application/use-cases/commands/eliminar-eucaristia');
const CrearEvento = require('../application/use-cases/commands/crear-evento');
const ActualizarEvento = require('../application/use-cases/commands/actualizar-evento');
const EliminarEvento = require('../application/use-cases/commands/eliminar-evento');
const RegistrarIntencionMisa = require('../application/use-cases/commands/registrar-intencion-misa');
const AsignarIntencionMisa = require('../application/use-cases/commands/asignar-intencion-misa');
const RechazarIntencionMisa = require('../application/use-cases/commands/rechazar-intencion-misa');
const EliminarIntencionMisa = require('../application/use-cases/commands/eliminar-intencion-misa');
const RegistrarInscripcionCatequesis = require('../application/use-cases/commands/registrar-inscripcion-catequesis');
const RevisarInscripcionCatequesis = require('../application/use-cases/commands/revisar-inscripcion-catequesis');
const EliminarInscripcionCatequesis = require('../application/use-cases/commands/eliminar-inscripcion-catequesis');
const RegistrarInscritoCatequesis = require('../application/use-cases/commands/registrar-inscrito-catequesis');
const ActualizarInscritoCatequesis = require('../application/use-cases/commands/actualizar-inscrito-catequesis');
const EliminarInscritoCatequesis = require('../application/use-cases/commands/eliminar-inscrito-catequesis');
const RegistrarHistorialInscrito = require('../application/use-cases/commands/registrar-historial-inscrito');
const RegistrarSolicitudSacramento = require('../application/use-cases/commands/registrar-solicitud-sacramento');
const AsignarSolicitudSacramento = require('../application/use-cases/commands/asignar-solicitud-sacramento');
const AprobarSolicitudSacramento = require('../application/use-cases/commands/aprobar-solicitud-sacramento');
const RechazarSolicitudSacramento = require('../application/use-cases/commands/rechazar-solicitud-sacramento');
const EliminarSolicitudSacramento = require('../application/use-cases/commands/eliminar-solicitud-sacramento');
const RegistrarBeneficiarioSolicitud = require('../application/use-cases/commands/registrar-beneficiario-solicitud');
const EliminarBeneficiarioSolicitud = require('../application/use-cases/commands/eliminar-beneficiario-solicitud');
const RegistrarCertificado = require('../application/use-cases/commands/registrar-certificado');
const EmitirCertificado = require('../application/use-cases/commands/emitir-certificado');
const RechazarCertificado = require('../application/use-cases/commands/rechazar-certificado');
const EliminarCertificado = require('../application/use-cases/commands/eliminar-certificado');
const RegistrarDocumento = require('../application/use-cases/commands/registrar-documento');
const EliminarDocumento = require('../application/use-cases/commands/eliminar-documento');
const CrearNotificacion = require('../application/use-cases/commands/crear-notificacion');
const NotificarSacerdote = require('../application/use-cases/commands/notificar-sacerdote');
const NotificarCoordinadorNuevoMiembro = require('../application/use-cases/commands/notificar-coordinador-nuevo-miembro');
const MarcarNotificacionLeida = require('../application/use-cases/commands/marcar-notificacion-leida');
const MarcarTodasNotificacionesLeidas = require('../application/use-cases/commands/marcar-todas-notificaciones-leidas');
const EnviarNotificacionMiembros = require('../application/use-cases/commands/enviar-notificacion-miembros');
const CrearFondo = require('../application/use-cases/commands/crear-fondo');
const ActualizarFondo = require('../application/use-cases/commands/actualizar-fondo');
const EliminarFondo = require('../application/use-cases/commands/eliminar-fondo');
const NotificarTesoreroPorMovimiento = require('../application/use-cases/commands/notificar-tesorero-por-movimiento');
const RegistrarMovimientoFinanciero = require('../application/use-cases/commands/registrar-movimiento-financiero');
const ActualizarMovimientoFinanciero = require('../application/use-cases/commands/actualizar-movimiento-financiero');
const EliminarMovimientoFinanciero = require('../application/use-cases/commands/eliminar-movimiento-financiero');
const GenerarCierreMes = require('../application/use-cases/commands/generar-cierre-mes');
const EliminarCierreMes = require('../application/use-cases/commands/eliminar-cierre-mes');
const RegistrarDonacion = require('../application/use-cases/commands/registrar-donacion');
const RevisarDonacion = require('../application/use-cases/commands/revisar-donacion');
const EliminarDonacion = require('../application/use-cases/commands/eliminar-donacion');
const CrearComunicado = require('../application/use-cases/commands/crear-comunicado');
const ActualizarComunicado = require('../application/use-cases/commands/actualizar-comunicado');
const EliminarComunicado = require('../application/use-cases/commands/eliminar-comunicado');
const RegistrarActa = require('../application/use-cases/commands/registrar-acta');
const ActualizarActa = require('../application/use-cases/commands/actualizar-acta');
const EliminarActa = require('../application/use-cases/commands/eliminar-acta');

const UsuarioController = require('../presentation/controllers/usuario.controller');
const AuthController = require('../presentation/controllers/auth.controller');
const CapillaController = require('../presentation/controllers/capilla.controller');
const PersonaController = require('../presentation/controllers/persona.controller');
const EucaristiaController = require('../presentation/controllers/eucaristia.controller');
const EventoController = require('../presentation/controllers/evento.controller');
const IntencionMisaController = require('../presentation/controllers/intencion-misa.controller');
const InscripcionCatequesisController = require('../presentation/controllers/inscripcion-catequesis.controller');
const InscritoCatequesisController = require('../presentation/controllers/inscrito-catequesis.controller');
const HistorialInscritoController = require('../presentation/controllers/historial-inscrito.controller');
const SolicitudSacramentoController = require('../presentation/controllers/solicitud-sacramento.controller');
const BeneficiarioSolicitudController = require('../presentation/controllers/beneficiario-solicitud.controller');
const CertificadoController = require('../presentation/controllers/certificado.controller');
const DocumentoController = require('../presentation/controllers/documento.controller');
const FondoController = require('../presentation/controllers/fondo.controller');
const MovimientoFinancieroController = require('../presentation/controllers/movimiento-financiero.controller');
const CierreMesController = require('../presentation/controllers/cierre-mes.controller');
const DonacionController = require('../presentation/controllers/donacion.controller');
const ComunicadoController = require('../presentation/controllers/comunicado.controller');
const NotificacionController = require('../presentation/controllers/notificacion.controller');
const ActaController = require('../presentation/controllers/acta.controller');
const AuditoriaController = require('../presentation/controllers/auditoria.controller');
const EstadisticasController = require('../presentation/controllers/estadisticas.controller');

function createContainer(dataSource) {
    const usuarioRepository = new PostgresUsuarioRepository(pool);
    const personaRepository = new PostgresPersonaRepository(pool);
    const capillaRepository = new PostgresCapillaRepository(pool);
    // Una sola instancia: todas las lecturas e invalidaciones comparten las mismas claves.
    const cache = new MemoryCache();
    const eucaristiaRepository = new PostgresEucaristiaRepository(pool);
    const eventoRepository = new PostgresEventoRepository(pool);
    const intencionMisaRepository = new PostgresIntencionMisaRepository(pool);
    // Evento + eucaristía: unidad de trabajo con TypeORM (D-06); el resto usa pg.
    const eventosTransaction = new TypeOrmEventosTransaction(dataSource);
    const certificadoRepository = new PostgresCertificadoRepository(pool);
    const inscripcionCatequesisRepository = new PostgresInscripcionCatequesisRepository(pool);
    const inscritoCatequesisRepository = new PostgresInscritoCatequesisRepository(pool);
    const historialInscritoRepository = new PostgresHistorialInscritoRepository(pool);
    const inscritosTransaction = new PgInscritosTransaction(pool);
    const solicitudSacramentoRepository = new PostgresSolicitudSacramentoRepository(pool);
    const beneficiarioSolicitudRepository = new PostgresBeneficiarioSolicitudRepository(pool);
    const documentoRepository = new PostgresDocumentoRepository(pool);
    const generadorCertificadoPdf = new PdfkitCertificadoGenerator();
    const hasher = new BcryptHasher();
    const tokenService = new JwtTokenService(jwtConfig);
    const notificacionRepository = new PostgresNotificacionRepository(pool);
    const fondoRepository = new PostgresFondoRepository(pool);
    const movimientoFinancieroRepository = new PostgresMovimientoFinancieroRepository(pool);
    const cierreMesRepository = new PostgresCierreMesRepository(pool);
    const donacionRepository = new PostgresDonacionRepository(pool);
    const comunicadoRepository = new PostgresComunicadoRepository(pool);
    const actaRepository = new PostgresActaRepository(pool);
    const auditoriaRepository = new PostgresAuditoriaRepository(pool);
    const estadisticasRepository = new PostgresEstadisticasRepository(pool);

    // Notificaciones: los casos de uso que avisan a otros usuarios las reciben como
    // funciones (crearNotificacion, notificarSacerdote, ...), igual que antes recibían
    // las funciones del servicio antiguo.
    const crearNotificacionCaso = new CrearNotificacion(notificacionRepository);
    const notificarSacerdoteCaso = new NotificarSacerdote(usuarioRepository, notificacionRepository);
    const notificarCoordinadorCaso = new NotificarCoordinadorNuevoMiembro(usuarioRepository, notificacionRepository);
    const crearNotificacion = (...args) => crearNotificacionCaso.execute(...args);
    // Envío a varios destinatarios en una sola transacción (todos o ninguno).
    const crearNotificaciones = (...args) => notificacionRepository.crearVarias(...args);
    const notificarSacerdote = (...args) => notificarSacerdoteCaso.execute(...args);
    const notificarCoordinadorNuevoMiembro = (...args) => notificarCoordinadorCaso.execute(...args);

    const usuarioController = new UsuarioController(
        new ListarUsuarios(usuarioRepository),
        new ObtenerUsuarioPorId(usuarioRepository),
        new ObtenerUsuarioPorCedula(usuarioRepository),
        new CrearUsuario(usuarioRepository, personaRepository, hasher, notificarCoordinadorNuevoMiembro),
        new ActualizarUsuario(usuarioRepository),
        new ActualizarPerfilUsuario(usuarioRepository, hasher),
        new DesactivarUsuario(usuarioRepository),
        new ActivarUsuario(usuarioRepository)
    );

    const authController = new AuthController(
        new IniciarSesion(usuarioRepository, hasher, tokenService, notificarSacerdote),
        new RegistrarLaico(
            usuarioRepository,
            personaRepository,
            hasher,
            notificarCoordinadorNuevoMiembro,
            notificarSacerdote
        ),
        new VerificarCedulaDisponible(usuarioRepository, personaRepository),
        new SolicitarRecuperacion(usuarioRepository, hasher, enviarCorreoRecuperacion),
        new RestablecerContrasena(usuarioRepository, hasher)
    );

    const capillaController = new CapillaController(
        new ListarCapillas(capillaRepository, cache, log),
        new ObtenerCapillaPorId(capillaRepository, cache, log),
        new CrearCapilla(capillaRepository, cache, log),
        new ActualizarCapilla(capillaRepository, cache, log),
        new EliminarCapilla(capillaRepository, cache, log)
    );

    const personaController = new PersonaController(
        new ListarPersonas(personaRepository),
        new ObtenerPersonaPorId(personaRepository),
        new ObtenerPersonaPorCedula(personaRepository),
        new RegistrarPersona(personaRepository),
        new ActualizarPersona(personaRepository),
        new EliminarPersona(personaRepository)
    );

    const eucaristiaController = new EucaristiaController(
        new ListarEucaristias(eucaristiaRepository),
        new ObtenerEucaristiaPorId(eucaristiaRepository),
        new CrearEucaristia(eucaristiaRepository),
        new ActualizarEucaristia(eucaristiaRepository),
        new MarcarEucaristiasRealizadas(eucaristiaRepository),
        new EliminarEucaristia(eucaristiaRepository)
    );

    const eventoController = new EventoController(
        new ListarEventos(eventoRepository),
        new ObtenerEventoPorId(eventoRepository),
        new CrearEvento(eventosTransaction, capillaRepository, notificarSacerdote, log),
        new ActualizarEvento(eventosTransaction, log),
        new EliminarEvento(eventosTransaction)
    );

    const intencionMisaController = new IntencionMisaController(
        new ListarIntencionesMisa(intencionMisaRepository),
        new ObtenerIntencionMisaPorId(intencionMisaRepository),
        new RegistrarIntencionMisa(intencionMisaRepository),
        new AsignarIntencionMisa(intencionMisaRepository, eucaristiaRepository, crearNotificacion),
        new RechazarIntencionMisa(intencionMisaRepository, crearNotificacion),
        new EliminarIntencionMisa(intencionMisaRepository)
    );

    const inscripcionCatequesisController = new InscripcionCatequesisController(
        new ListarInscripcionesCatequesis(inscripcionCatequesisRepository),
        new ObtenerInscripcionCatequesisPorId(inscripcionCatequesisRepository),
        new RegistrarInscripcionCatequesis(inscripcionCatequesisRepository, usuarioRepository, certificadoRepository),
        new RevisarInscripcionCatequesis(inscripcionCatequesisRepository, crearNotificacion, 'Aprobada'),
        new RevisarInscripcionCatequesis(inscripcionCatequesisRepository, crearNotificacion, 'Rechazada'),
        new EliminarInscripcionCatequesis(inscripcionCatequesisRepository)
    );

    const actualizarInscritoCatequesis = new ActualizarInscritoCatequesis(inscritosTransaction, personaRepository, certificadoRepository, log);
    const eliminarInscritoCatequesis = new EliminarInscritoCatequesis(inscritoCatequesisRepository, personaRepository, certificadoRepository);

    const inscritoCatequesisController = new InscritoCatequesisController(
        new ListarInscritosCatequesis(inscritoCatequesisRepository),
        new ObtenerInscritoCatequesisPorId(inscritoCatequesisRepository),
        new RegistrarInscritoCatequesis(inscritoCatequesisRepository, personaRepository, certificadoRepository),
        actualizarInscritoCatequesis,
        eliminarInscritoCatequesis
    );

    const historialInscritoController = new HistorialInscritoController(
        new ListarHistorialInscrito(historialInscritoRepository),
        new ObtenerHistorialInscritoPorId(historialInscritoRepository),
        new RegistrarHistorialInscrito(historialInscritoRepository)
    );

    const solicitudSacramentoController = new SolicitudSacramentoController(
        new ListarSolicitudesSacramento(solicitudSacramentoRepository),
        new ObtenerSolicitudSacramentoPorId(solicitudSacramentoRepository),
        new VerificarSolicitudDuplicada(solicitudSacramentoRepository),
        new RegistrarSolicitudSacramento(solicitudSacramentoRepository, usuarioRepository, certificadoRepository),
        new AsignarSolicitudSacramento(solicitudSacramentoRepository, documentoRepository, crearNotificacion),
        new AprobarSolicitudSacramento(solicitudSacramentoRepository, certificadoRepository, crearNotificacion),
        new RechazarSolicitudSacramento(solicitudSacramentoRepository, crearNotificacion),
        new EliminarSolicitudSacramento(solicitudSacramentoRepository)
    );

    const beneficiarioSolicitudController = new BeneficiarioSolicitudController(
        new ListarBeneficiariosSolicitud(beneficiarioSolicitudRepository),
        new RegistrarBeneficiarioSolicitud(beneficiarioSolicitudRepository, solicitudSacramentoRepository, certificadoRepository),
        new EliminarBeneficiarioSolicitud(beneficiarioSolicitudRepository)
    );

    const obtenerIdPersonaDeUsuario = new ObtenerIdPersonaDeUsuario(usuarioRepository);
    const certificadoController = new CertificadoController(
        new ListarCertificados(certificadoRepository, obtenerIdPersonaDeUsuario),
        new ObtenerCertificadoPorId(certificadoRepository),
        new VerificarPrerequisitoCertificado(certificadoRepository),
        obtenerIdPersonaDeUsuario,
        new RegistrarCertificado(certificadoRepository),
        new EmitirCertificado(
            certificadoRepository,
            usuarioRepository,
            personaRepository,
            inscritoCatequesisRepository,
            actualizarInscritoCatequesis,
            generadorCertificadoPdf,
            crearNotificacion
        ),
        new RechazarCertificado(
            certificadoRepository,
            usuarioRepository,
            personaRepository,
            solicitudSacramentoRepository,
            inscritoCatequesisRepository,
            eliminarInscritoCatequesis,
            crearNotificacion
        ),
        new EliminarCertificado(certificadoRepository)
    );

    const documentoController = new DocumentoController(
        new ListarDocumentos(documentoRepository),
        new ObtenerDocumentoPorId(documentoRepository),
        new RegistrarDocumento(documentoRepository),
        new EliminarDocumento(documentoRepository)
    );

    const notificacionController = new NotificacionController(
        new ListarNotificaciones(notificacionRepository),
        new MarcarNotificacionLeida(notificacionRepository),
        new MarcarTodasNotificacionesLeidas(notificacionRepository),
        new EnviarNotificacionMiembros(usuarioRepository, notificacionRepository)
    );

    const fondoController = new FondoController(
        new ListarFondos(fondoRepository),
        new ObtenerFondoPorId(fondoRepository),
        new CrearFondo(fondoRepository),
        new ActualizarFondo(fondoRepository),
        new EliminarFondo(fondoRepository)
    );

    const notificarTesoreroPorMovimiento = new NotificarTesoreroPorMovimiento(usuarioRepository, crearNotificaciones);
    const movimientoFinancieroController = new MovimientoFinancieroController(
        new ListarMovimientosFinancieros(movimientoFinancieroRepository),
        new ObtenerMovimientoFinancieroPorId(movimientoFinancieroRepository),
        new RegistrarMovimientoFinanciero(movimientoFinancieroRepository, fondoRepository, notificarTesoreroPorMovimiento),
        new ActualizarMovimientoFinanciero(movimientoFinancieroRepository, fondoRepository, notificarTesoreroPorMovimiento),
        new EliminarMovimientoFinanciero(movimientoFinancieroRepository)
    );

    const cierreMesController = new CierreMesController(
        new ListarCierresMes(cierreMesRepository),
        new ObtenerCierreMesPorId(cierreMesRepository),
        new GenerarCierreMes(cierreMesRepository),
        new EliminarCierreMes(cierreMesRepository)
    );

    const donacionController = new DonacionController(
        new ListarDonaciones(donacionRepository),
        new ObtenerDonacionPorId(donacionRepository),
        new RegistrarDonacion(donacionRepository),
        new RevisarDonacion(donacionRepository, crearNotificacion, 'Aprobado'),
        new RevisarDonacion(donacionRepository, crearNotificacion, 'Rechazado'),
        new EliminarDonacion(donacionRepository)
    );

    const comunicadoController = new ComunicadoController(
        new ListarComunicadosPublicos(comunicadoRepository),
        new ListarComunicados(comunicadoRepository),
        new ObtenerComunicadoPorId(comunicadoRepository),
        new CrearComunicado(comunicadoRepository, usuarioRepository, crearNotificaciones, notificarSacerdote),
        new ActualizarComunicado(comunicadoRepository, usuarioRepository, crearNotificaciones, notificarSacerdote),
        new EliminarComunicado(comunicadoRepository)
    );

    const actaController = new ActaController(
        new ListarActas(actaRepository),
        new ObtenerActaPorId(actaRepository),
        new RegistrarActa(actaRepository),
        new ActualizarActa(actaRepository),
        new EliminarActa(actaRepository)
    );

    const auditoriaController = new AuditoriaController(
        new ListarAuditoria(auditoriaRepository),
        new ObtenerRegistroAuditoriaPorId(auditoriaRepository)
    );

    const estadisticasController = new EstadisticasController(new ObtenerEstadisticasPublicas(estadisticasRepository));

    return {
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
    };
}

module.exports = { createContainer };

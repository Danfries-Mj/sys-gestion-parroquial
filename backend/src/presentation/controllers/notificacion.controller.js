const { toResponseDto, toResponseDtoList } = require('../../application/mappers/notificacion.mapper');
const ErrorNegocio = require('../../domain/errors/error-negocio');
const ErrorNoEncontrado = require('../../domain/errors/error-no-encontrado');
const conContexto = require('../errors/con-contexto');

/** En este módulo el sistema original respondía { mensaje: detalle, error: detalle }. */
const conDetalleComoMensaje = (error) => conContexto(error, error.message, [ErrorNegocio, ErrorNoEncontrado]);

class NotificacionController {
    constructor(listarNotificaciones, marcarNotificacionLeida, marcarTodasLeidas, enviarNotificacionMiembros) {
        this.listarNotificaciones = listarNotificaciones;
        this.marcarNotificacionLeida = marcarNotificacionLeida;
        this.marcarTodasLeidas = marcarTodasLeidas;
        this.enviarNotificacionMiembros = enviarNotificacionMiembros;
    }

    listar = async(req, res, next) => {
        try {
            const soloPendientes = req.query.solo_pendientes === 'true';
            const { notificaciones, pendientes } = await this.listarNotificaciones.execute(req.usuario.id_usuario, soloPendientes);

            res.json({
                mensaje: 'Notificaciones obtenidas correctamente',
                notificaciones: toResponseDtoList(notificaciones),
                pendientes
            });
        } catch (error) {
            next(error);
        }
    };

    marcarLeida = async(req, res, next) => {
        try {
            const notificacion = await this.marcarNotificacionLeida.execute(Number(req.params.id), req.usuario.id_usuario);
            res.json({ mensaje: 'Notificación marcada como leída', notificacion: toResponseDto(notificacion) });
        } catch (error) {
            next(conDetalleComoMensaje(error));
        }
    };

    enviarMiembros = async(req, res, next) => {
        try {
            const { id_usuario: idUsuario, titulo, mensaje } = req.body || {};
            const enviadas = await this.enviarNotificacionMiembros.execute(req.usuario, { idUsuario, titulo, mensaje });
            res.status(201).json({ mensaje: 'Notificación enviada correctamente', enviadas });
        } catch (error) {
            next(conDetalleComoMensaje(error));
        }
    };

    marcarTodas = async(req, res, next) => {
        try {
            const marcadas = await this.marcarTodasLeidas.execute(req.usuario.id_usuario);
            res.json({ mensaje: 'Todas las notificaciones fueron marcadas como leídas', marcadas: marcadas.length });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = NotificacionController;

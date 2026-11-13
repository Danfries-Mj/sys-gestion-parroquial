const ErrorNoEncontrado = require('../../../domain/errors/error-no-encontrado');

class MarcarNotificacionLeida {
    constructor(notificacionRepository) {
        this.notificacionRepository = notificacionRepository;
    }

    async execute(idNotificacion, idUsuario) {
        // fn_marcar_notificacion_leida solo actualiza si la notificación es del usuario.
        const notificacion = await this.notificacionRepository.marcarLeida(idNotificacion, idUsuario);
        if (!notificacion) {
            throw new ErrorNoEncontrado('Notificación no encontrada');
        }
        return notificacion;
    }
}

module.exports = MarcarNotificacionLeida;

class MarcarTodasNotificacionesLeidas {
    constructor(notificacionRepository) {
        this.notificacionRepository = notificacionRepository;
    }

    execute(idUsuario) {
        return this.notificacionRepository.marcarTodasLeidas(idUsuario);
    }
}

module.exports = MarcarTodasNotificacionesLeidas;

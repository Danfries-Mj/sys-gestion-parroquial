class ListarNotificaciones {
    constructor(notificacionRepository) {
        this.notificacionRepository = notificacionRepository;
    }

    async execute(idUsuario, soloPendientes = false) {
        const notificaciones = await this.notificacionRepository.listarPorUsuario(idUsuario, soloPendientes);
        const pendientes = await this.notificacionRepository.contarPendientes(idUsuario);
        return { notificaciones, pendientes };
    }
}

module.exports = ListarNotificaciones;

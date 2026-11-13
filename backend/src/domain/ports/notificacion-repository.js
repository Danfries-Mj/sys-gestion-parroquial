/**
 * Puerto de salida de notificaciones.
 */
class NotificacionRepository {
    async listarPorUsuario(_idUsuario, _soloPendientes) {
        throw new Error('NotificacionRepository.listarPorUsuario debe ser implementado');
    }

    async contarPendientes(_idUsuario) {
        throw new Error('NotificacionRepository.contarPendientes debe ser implementado');
    }

    async crear(_idUsuario, _titulo, _mensaje) {
        throw new Error('NotificacionRepository.crear debe ser implementado');
    }

    /**
     * Crea la misma notificación para varios usuarios como una unidad atómica:
     * o se crean todas, o ninguna.
     */
    async crearVarias(_idsUsuario, _titulo, _mensaje) {
        throw new Error('NotificacionRepository.crearVarias debe ser implementado');
    }

    async marcarLeida(_idNotificacion, _idUsuario) {
        throw new Error('NotificacionRepository.marcarLeida debe ser implementado');
    }

    async marcarTodasLeidas(_idUsuario) {
        throw new Error('NotificacionRepository.marcarTodasLeidas debe ser implementado');
    }
}

module.exports = NotificacionRepository;

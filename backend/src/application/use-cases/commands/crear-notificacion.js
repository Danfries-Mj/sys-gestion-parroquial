/**
 * Crea una notificación para un usuario. Los demás casos de uso la reciben como
 * función (`crearNotificacion(idUsuario, titulo, mensaje)`) desde el contenedor.
 */
class CrearNotificacion {
    constructor(notificacionRepository) {
        this.notificacionRepository = notificacionRepository;
    }

    async execute(idUsuario, titulo, mensaje) {
        // Invariante interno (lo llaman otros casos de uso, no el usuario): si falla
        // es un error de programación y responde 500, igual que antes.
        if (!idUsuario || !titulo || !mensaje) {
            throw new Error('id_usuario, titulo y mensaje son obligatorios');
        }
        return this.notificacionRepository.crear(idUsuario, titulo, mensaje);
    }
}

module.exports = CrearNotificacion;

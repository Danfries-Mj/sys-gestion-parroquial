const ErrorNegocio = require('../../../domain/errors/error-negocio');
const UsuarioSpecification = require('../../../domain/specifications/usuario-specification');

/**
 * El Coordinador envía un aviso a los miembros de su capilla: a uno puntual
 * (idUsuario) o, si no se indica, a todos los miembros activos (sin incluirse).
 * Devuelve cuántas notificaciones se enviaron.
 */
class EnviarNotificacionMiembros {
    constructor(usuarioRepository, notificacionRepository) {
        this.usuarioRepository = usuarioRepository;
        this.notificacionRepository = notificacionRepository;
    }

    async execute(usuarioActual, { idUsuario, titulo, mensaje }) {
        if (!titulo || !mensaje) {
            throw new ErrorNegocio('titulo y mensaje son obligatorios');
        }

        if (!usuarioActual.id_capilla) {
            throw new ErrorNegocio('No tienes una capilla asignada');
        }

        const destinatarios = idUsuario ?
            [await this.validarMiembro(idUsuario, usuarioActual)] :
            await this.miembrosActivos(usuarioActual);

        // Envío atómico: o lo reciben todos los destinatarios, o ninguno.
        await this.notificacionRepository.crearVarias(destinatarios, titulo, mensaje);

        return destinatarios.length;
    }

    async validarMiembro(idUsuario, usuarioActual) {
        const destinatario = await this.usuarioRepository.buscarPorId(idUsuario);
        if (!destinatario || destinatario.idCapilla !== usuarioActual.id_capilla) {
            throw new ErrorNegocio('El miembro indicado no pertenece a tu capilla');
        }
        // El envío masivo solo alcanza miembros activos; el puntual tampoco puede
        // notificar a un miembro desactivado.
        if (!destinatario.activo) {
            throw new ErrorNegocio('El miembro indicado está desactivado');
        }
        return destinatario.idUsuario;
    }

    async miembrosActivos(usuarioActual) {
        const miembros = await this.usuarioRepository.buscar(
            new UsuarioSpecification({ idCapilla: usuarioActual.id_capilla, activo: true })
        );
        return miembros
            .map((miembro) => miembro.idUsuario)
            .filter((id) => id !== usuarioActual.id_usuario);
    }
}

module.exports = EnviarNotificacionMiembros;

const UsuarioSpecification = require('../../../domain/specifications/usuario-specification');

/**
 * Avisa al Coordinador de una capilla cuando se registra un nuevo miembro en ella.
 * Si la capilla no tiene Coordinador, no hay a quién notificar.
 */
class NotificarCoordinadorNuevoMiembro {
    constructor(usuarioRepository, notificacionRepository) {
        this.usuarioRepository = usuarioRepository;
        this.notificacionRepository = notificacionRepository;
    }

    async execute(idCapilla, nombreCompleto) {
        if (!idCapilla) return;

        const coordinadores = await this.usuarioRepository.buscar(
            new UsuarioSpecification({ rol: 'Coordinador', idCapilla, activo: true })
        );

        await this.notificacionRepository.crearVarias(
            coordinadores.map((coordinador) => coordinador.idUsuario),
            'Nuevo miembro en tu capilla',
            `${nombreCompleto} se registró en tu capilla.`
        );
    }
}

module.exports = NotificarCoordinadorNuevoMiembro;

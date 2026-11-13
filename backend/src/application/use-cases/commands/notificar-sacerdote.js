const UsuarioSpecification = require('../../../domain/specifications/usuario-specification');

/**
 * Avisa al Sacerdote activo (nuevos usuarios, eventos de capilla y comunicados
 * enviados por un Coordinador).
 */
class NotificarSacerdote {
    constructor(usuarioRepository, notificacionRepository) {
        this.usuarioRepository = usuarioRepository;
        this.notificacionRepository = notificacionRepository;
    }

    async execute(titulo, mensaje) {
        const sacerdotes = await this.usuarioRepository.buscar(
            new UsuarioSpecification({ rol: 'Sacerdote', activo: true })
        );

        await this.notificacionRepository.crearVarias(
            sacerdotes.map((sacerdote) => sacerdote.idUsuario), titulo, mensaje
        );
    }
}

module.exports = NotificarSacerdote;

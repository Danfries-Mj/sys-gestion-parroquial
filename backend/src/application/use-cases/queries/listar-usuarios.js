const UsuarioSpecification = require('../../../domain/specifications/usuario-specification');

class ListarUsuarios {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    async execute(filtros, usuarioActual) {
        // Un Coordinador solo puede ver los miembros de su propia capilla,
        // sin importar qué id_capilla venga en la consulta.
        const idCapilla = usuarioActual.rol === 'Coordinador' ?
            usuarioActual.id_capilla :
            filtros.idCapilla;

        const specification = new UsuarioSpecification({
            rol: filtros.rol,
            idCapilla
        });

        return this.usuarioRepository.buscar(specification);
    }
}

module.exports = ListarUsuarios;

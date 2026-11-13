const { Usuario } = require('../../../domain/entities/usuario');
const { validarUnicoSacerdote } = require('./validar-unico-sacerdote');

class ActualizarUsuario {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    async execute(id, datos, idUsuarioEditor) {
        Usuario.validarRol(datos.rol);

        await validarUnicoSacerdote(this.usuarioRepository, datos.rol, id);

        return this.usuarioRepository.actualizar(id, {
            rol: datos.rol,
            idCapilla: datos.idCapilla || null,
            activo: datos.activo !== undefined ? datos.activo : true
        }, idUsuarioEditor);
    }
}

module.exports = ActualizarUsuario;

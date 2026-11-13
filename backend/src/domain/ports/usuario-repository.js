/**
 * Puerto de salida de usuarios.
 *
 * La aplicación depende de este contrato y no de PostgreSQL.
 */
class UsuarioRepository {
    async buscar(_specification) {
        throw new Error('UsuarioRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('UsuarioRepository.buscarPorId debe ser implementado');
    }

    async buscarPorCedula(_cedula) {
        throw new Error('UsuarioRepository.buscarPorCedula debe ser implementado');
    }

    async buscarPorPersona(_idPersona) {
        throw new Error('UsuarioRepository.buscarPorPersona debe ser implementado');
    }

    async buscarPorCorreo(_correo) {
        throw new Error('UsuarioRepository.buscarPorCorreo debe ser implementado');
    }

    async buscarCredencialesPorCorreo(_correo) {
        throw new Error('UsuarioRepository.buscarCredencialesPorCorreo debe ser implementado');
    }

    async buscarCredencialesPorId(_id) {
        throw new Error('UsuarioRepository.buscarCredencialesPorId debe ser implementado');
    }

    async guardarCodigoRecuperacion(_id, _codigoHash, _expira) {
        throw new Error('UsuarioRepository.guardarCodigoRecuperacion debe ser implementado');
    }

    async actualizarContrasenaYLimpiarCodigo(_id, _contrasenaHash) {
        throw new Error('UsuarioRepository.actualizarContrasenaYLimpiarCodigo debe ser implementado');
    }

    async crearConPersona(_datos, _idUsuarioCreador) {
        throw new Error('UsuarioRepository.crearConPersona debe ser implementado');
    }

    async actualizar(_id, _datos, _idUsuarioEditor) {
        throw new Error('UsuarioRepository.actualizar debe ser implementado');
    }

    async actualizarPerfil(_id, _datos) {
        throw new Error('UsuarioRepository.actualizarPerfil debe ser implementado');
    }

    async cambiarEstado(_id, _activo, _idUsuarioEditor) {
        throw new Error('UsuarioRepository.cambiarEstado debe ser implementado');
    }
}

module.exports = UsuarioRepository;

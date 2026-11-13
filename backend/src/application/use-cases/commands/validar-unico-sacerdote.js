const ErrorNegocio = require('../../../domain/errors/error-negocio');
const UsuarioSpecification = require('../../../domain/specifications/usuario-specification');

const ERROR_SACERDOTE_UNICO = 'Ya existe un usuario con rol Sacerdote. Solo puede haber uno activo a la vez.';

/** Regla compartida por crear, actualizar y activar usuario. */
async function validarUnicoSacerdote(usuarioRepository, rol, idExcluido) {
    if (rol !== 'Sacerdote') return;

    const sacerdotes = await usuarioRepository.buscar(
        new UsuarioSpecification({ rol: 'Sacerdote', activo: true })
    );
    const otroSacerdote = sacerdotes.some((s) => s.idUsuario !== idExcluido);

    if (otroSacerdote) {
        throw new ErrorNegocio(ERROR_SACERDOTE_UNICO);
    }
}

module.exports = { validarUnicoSacerdote, ERROR_SACERDOTE_UNICO };

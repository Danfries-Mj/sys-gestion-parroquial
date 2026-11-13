const { sinPermiso } = require('../../../domain/errors/sin-permiso');
const UsuarioSpecification = require('../../../domain/specifications/usuario-specification');

function validarAlcanceCoordinador(usuario, idCapilla) {
    if (usuario.rol === 'Coordinador' && Number(idCapilla) !== Number(usuario.id_capilla)) {
        throw sinPermiso('El coordinador solo puede gestionar comunicados de su propia capilla');
    }
}

/**
 * Un comunicado enviado llega a los Laicos y Coordinadores activos de la capilla
 * (o de toda la parroquia si es general). Si lo envió un Coordinador, también se
 * avisa al Sacerdote.
 */
async function notificarComunicadoEnviado({ usuarioRepository, crearNotificaciones, notificarSacerdote }, comunicado, usuarioQueEnvia) {
    const idCapilla = comunicado.idCapilla || undefined;
    const destinatarios = await Promise.all([
        usuarioRepository.buscar(new UsuarioSpecification({ rol: 'Laico', idCapilla, activo: true })),
        usuarioRepository.buscar(new UsuarioSpecification({ rol: 'Coordinador', idCapilla, activo: true }))
    ]);

    // Envío atómico: el comunicado llega a todos los destinatarios o a ninguno.
    await crearNotificaciones(
        destinatarios.flat().map((usuario) => usuario.idUsuario), comunicado.titulo, comunicado.mensaje
    );

    if (usuarioQueEnvia?.rol === 'Coordinador') {
        await notificarSacerdote(`Comunicado de un Coordinador: ${comunicado.titulo}`, comunicado.mensaje);
    }
}

module.exports = { validarAlcanceCoordinador, notificarComunicadoEnviado };

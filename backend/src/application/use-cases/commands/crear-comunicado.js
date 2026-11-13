const { validarAlcanceCoordinador, notificarComunicadoEnviado } = require('./reglas-comunicado');

class CrearComunicado {
    constructor(comunicadoRepository, usuarioRepository, crearNotificaciones, notificarSacerdote) {
        this.comunicadoRepository = comunicadoRepository;
        this.notificadores = { usuarioRepository, crearNotificaciones, notificarSacerdote };
    }

    async execute(datos, usuarioActual) {
        validarAlcanceCoordinador(usuarioActual, datos.idCapilla);

        const comunicado = await this.comunicadoRepository.crear({
            titulo: datos.titulo,
            mensaje: datos.mensaje,
            idCapilla: datos.idCapilla,
            estado: datos.estado || 'Borrador',
            creadoPor: usuarioActual.id_usuario
        });

        if (comunicado.estado === 'Enviado') {
            await notificarComunicadoEnviado(this.notificadores, comunicado, usuarioActual);
        }

        return comunicado;
    }
}

module.exports = CrearComunicado;

const { validarAlcanceCoordinador, notificarComunicadoEnviado } = require('./reglas-comunicado');

class ActualizarComunicado {
    constructor(comunicadoRepository, usuarioRepository, crearNotificaciones, notificarSacerdote) {
        this.comunicadoRepository = comunicadoRepository;
        this.notificadores = { usuarioRepository, crearNotificaciones, notificarSacerdote };
    }

    async execute(id, datos, usuarioActual) {
        const anterior = await this.comunicadoRepository.buscarPorId(id);

        validarAlcanceCoordinador(usuarioActual, datos.idCapilla);

        const comunicado = await this.comunicadoRepository.actualizar(id, {
            titulo: datos.titulo,
            mensaje: datos.mensaje,
            idCapilla: datos.idCapilla,
            estado: datos.estado || 'Borrador'
        });

        if (!comunicado) return null;

        // Solo se notifica la primera vez que pasa a Enviado.
        if (comunicado.estado === 'Enviado' && anterior?.estado !== 'Enviado') {
            await notificarComunicadoEnviado(this.notificadores, comunicado, usuarioActual);
        }

        return comunicado;
    }
}

module.exports = ActualizarComunicado;

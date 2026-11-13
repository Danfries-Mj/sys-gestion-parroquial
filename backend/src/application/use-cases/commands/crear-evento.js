const {
    validarAlcanceCoordinador,
    validarEucaristiaDuplicada,
    datosEvento,
    sincronizarEucaristiaDeEvento
} = require('./reglas-evento');

class CrearEvento {
    constructor(eventosTransaction, capillaRepository, notificarSacerdote, log) {
        this.eventosTransaction = eventosTransaction;
        this.capillaRepository = capillaRepository;
        this.notificarSacerdote = notificarSacerdote;
        this.log = log;
    }

    /** El evento y su eucaristía vinculada se guardan en una sola transacción. */
    async execute(datos, usuario) {
        const evento = await this.eventosTransaction.run(async({ eventoRepository, eucaristiaRepository }) => {
            validarAlcanceCoordinador(usuario, datos.tipoAmbito, datos.idCapilla);
            await validarEucaristiaDuplicada(eventoRepository, datos.categoria, datos.fecha, datos.horaInicio);

            const creado = await eventoRepository.crear({ ...datosEvento(datos), creadoPor: usuario.id_usuario });
            this.log('evento_escrito_pendiente');

            await sincronizarEucaristiaDeEvento(eucaristiaRepository, creado, usuario.id_usuario);
            this.log('eucaristia_sincronizada_pendiente');

            return creado;
        });

        // Al Sacerdote le interesa enterarse de los eventos que crea un Coordinador en su
        // capilla; si el evento lo crea el propio Sacerdote, no hace falta avisarle.
        if (usuario.rol !== 'Sacerdote' && datos.tipoAmbito === 'Capilla') {
            const capilla = await this.capillaRepository.buscarPorId(datos.idCapilla);
            await this.notificarSacerdote(
                'Nuevo evento en una capilla',
                `Se creó el evento "${evento.nombre}" en ${capilla?.nombre ?? 'una capilla'}.`
            );
        }

        return evento;
    }
}

module.exports = CrearEvento;

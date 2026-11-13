const {
    validarAlcanceCoordinador,
    validarEventoDeSuCapilla,
    validarEucaristiaDuplicada,
    datosEvento,
    sincronizarEucaristiaDeEvento
} = require('./reglas-evento');

class ActualizarEvento {
    constructor(eventosTransaction, log) {
        this.eventosTransaction = eventosTransaction;
        this.log = log;
    }

    /**
     * Concurrencia pesimista: el evento se lee con bloqueo (FOR UPDATE), así una
     * segunda edición simultánea espera a que esta termine y valida sobre el dato
     * ya actualizado. Evento y eucaristía vinculada se guardan en la misma transacción.
     */
    execute(id, datos, usuario) {
        return this.eventosTransaction.run(async({ eventoRepository, eucaristiaRepository }) => {
            const existente = await eventoRepository.buscarPorIdParaActualizar(id);
            this.log('evento_bloqueado', { idEvento: id, encontrado: Boolean(existente) });

            if (!existente) {
                return null;
            }

            validarAlcanceCoordinador(usuario, datos.tipoAmbito, datos.idCapilla);
            validarEventoDeSuCapilla(usuario, existente);
            await validarEucaristiaDuplicada(eventoRepository, datos.categoria, datos.fecha, datos.horaInicio, id);

            const evento = await eventoRepository.actualizar(id, datosEvento(datos));
            this.log('evento_escrito_pendiente');

            await sincronizarEucaristiaDeEvento(eucaristiaRepository, evento, usuario.id_usuario);
            this.log('eucaristia_sincronizada_pendiente');

            return evento;
        });
    }
}

module.exports = ActualizarEvento;

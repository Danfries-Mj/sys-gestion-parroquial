const { validarEventoDeSuCapilla } = require('./reglas-evento');

class EliminarEvento {
    constructor(eventosTransaction) {
        this.eventosTransaction = eventosTransaction;
    }

    /**
     * Se bloquea el evento antes de comprobar el alcance del Coordinador y borrarlo.
     * La eucaristía vinculada se elimina en cascada (eucaristias.id_evento ON DELETE CASCADE).
     */
    execute(id, usuario) {
        return this.eventosTransaction.run(async({ eventoRepository }) => {
            const existente = await eventoRepository.buscarPorIdParaActualizar(id);

            if (!existente) {
                return null;
            }

            validarEventoDeSuCapilla(usuario, existente);

            return eventoRepository.eliminar(id);
        });
    }
}

module.exports = EliminarEvento;

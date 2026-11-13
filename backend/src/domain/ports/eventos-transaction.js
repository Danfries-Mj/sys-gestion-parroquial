/**
 * Puerto de la unidad de trabajo de eventos.
 *
 * run(trabajo) ejecuta `trabajo({ eventoRepository, eucaristiaRepository })` dentro
 * de una sola transacción: si el trabajo termina se confirma (COMMIT); si lanza un
 * error se deshace todo (ROLLBACK) y el error se propaga.
 */
class EventosTransaction {
    async run(_trabajo) {
        throw new Error('EventosTransaction.run debe ser implementado');
    }
}

module.exports = EventosTransaction;

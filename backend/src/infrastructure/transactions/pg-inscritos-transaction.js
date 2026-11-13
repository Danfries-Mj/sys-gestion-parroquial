const InscritosTransaction = require('../../domain/ports/inscritos-transaction');
const withTransaction = require('../database/with-transaction');
const PostgresInscritoCatequesisRepository = require('../repositories/postgres-inscrito-catequesis-repository');
const PostgresHistorialInscritoRepository = require('../repositories/postgres-historial-inscrito-repository');
const { log } = require('../observability/trace');

/**
 * Unidad de trabajo de inscritos con pg: el inscrito y su historial se escriben
 * con el mismo cliente, dentro de una sola transacción.
 */
class PgInscritosTransaction extends InscritosTransaction {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async run(trabajo) {
        log('tx_requested');
        try {
            const result = await withTransaction(this.pool, (client) => trabajo({
                inscritoRepository: new PostgresInscritoCatequesisRepository(client),
                historialInscritoRepository: new PostgresHistorialInscritoRepository(client)
            }));
            log('tx_committed');
            return result;
        } catch (error) {
            log('tx_failed', { code: error.code ?? 'TX_ERROR' });
            throw error;
        }
    }
}

module.exports = PgInscritosTransaction;

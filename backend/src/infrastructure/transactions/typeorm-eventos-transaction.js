const EventosTransaction = require('../../domain/ports/eventos-transaction');
const { TypeOrmEventoRepository, adaptarManager } = require('../repositories/typeorm-evento-repository');
const PostgresEucaristiaRepository = require('../repositories/postgres-eucaristia-repository');
const { log } = require('../observability/trace');

/**
 * Unidad de trabajo evento + eucaristía con TypeORM (D-06), como
 * TypeOrmSalaryTransaction del taller: `dataSource.transaction` abre la
 * transacción, hace COMMIT si el trabajo termina y ROLLBACK si lanza un error.
 * Implementa el mismo puerto que PgEventosTransaction, así que los casos de uso
 * CrearEvento, ActualizarEvento y EliminarEvento no cambian.
 */
class TypeOrmEventosTransaction extends EventosTransaction {
    constructor(dataSource) {
        super();
        this.dataSource = dataSource;
    }

    async run(trabajo) {
        log('tx_requested');
        try {
            const result = await this.dataSource.transaction((manager) => trabajo({
                eventoRepository: new TypeOrmEventoRepository(manager),
                eucaristiaRepository: new PostgresEucaristiaRepository(adaptarManager(manager))
            }));
            log('tx_committed');
            return result;
        } catch (error) {
            log('tx_failed', { code: error.code ?? 'TX_ERROR' });
            throw error;
        }
    }
}

module.exports = TypeOrmEventosTransaction;

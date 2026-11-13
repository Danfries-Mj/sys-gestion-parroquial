const PostgresEventoRepository = require('./postgres-evento-repository');
const Evento = require('../../domain/entities/evento');

/**
 * Adapta el EntityManager de una transacción de TypeORM a la interfaz
 * `query(sql, valores) → { rows }` que usan los repositorios de pg. Todas las
 * consultas corren en el mismo QueryRunner, es decir, en la misma transacción.
 */
function adaptarManager(manager) {
    return {
        query: async(sql, valores) => {
            const resultado = await manager.queryRunner.query(sql, valores, true);
            return { rows: resultado.records };
        }
    };
}

/**
 * Repositorio de eventos dentro de la transacción de TypeORM. La lectura con
 * bloqueo usa el EntitySchema `EventoRecord` y el bloqueo pesimista de TypeORM
 * (`pessimistic_write` = `SELECT … FOR UPDATE`, D-17). El resto de operaciones
 * reutiliza las consultas a las funciones fn_* del repositorio de pg.
 */
class TypeOrmEventoRepository extends PostgresEventoRepository {
    constructor(manager) {
        super(adaptarManager(manager));
        this.manager = manager;
    }

    async buscarPorIdParaActualizar(id) {
        const record = await this.manager.getRepository('EventoRecord').findOne({
            where: { idEvento: Number(id) },
            lock: { mode: 'pessimistic_write' }
        });
        return record ? new Evento(record) : null;
    }
}

module.exports = { TypeOrmEventoRepository, adaptarManager };

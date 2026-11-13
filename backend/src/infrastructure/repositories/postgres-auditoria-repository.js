const AuditoriaRepository = require('../../domain/ports/auditoria-repository');
const { toDomain, toDomainList } = require('../mappers/registro-auditoria-persistence.mapper');

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.tablaAfectada) {
        add('tabla_afectada = ?', specification.tablaAfectada);
    }

    if (specification.idUsuario) {
        add('id_usuario = ?', specification.idUsuario);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

class PostgresAuditoriaRepository extends AuditoriaRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(`SELECT * FROM vista_auditoria ${clause} ORDER BY fecha DESC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query('SELECT * FROM vista_auditoria WHERE id_auditoria = $1', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresAuditoriaRepository;

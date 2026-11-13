const ComunicadoRepository = require('../../domain/ports/comunicado-repository');
const { toDomain, toDomainList } = require('../mappers/comunicado-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_COMUNICADO_BASE = `
    SELECT * FROM vista_comunicados com
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.idCapilla) {
        add(
            specification.incluirGenerales ? '(com.id_capilla = ? OR com.id_capilla IS NULL)' : 'com.id_capilla = ?',
            specification.idCapilla
        );
    }

    if (specification.estado) {
        add('com.estado = ?', specification.estado);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

class PostgresComunicadoRepository extends ComunicadoRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(
            `${SELECT_COMUNICADO_BASE} ${clause} ORDER BY com.fecha_creacion DESC`, values
        );
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query(`${SELECT_COMUNICADO_BASE} WHERE com.id_comunicado = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async crear({ titulo, mensaje, idCapilla, estado, creadoPor }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_comunicado($1, $2, $3, $4, $5)', [titulo, mensaje, idCapilla, estado, creadoPor]
        );
        return toDomain(result.rows[0]);
    }

    async actualizar(id, { titulo, mensaje, idCapilla, estado }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_actualizar_comunicado($1, $2, $3, $4, $5)', [id, titulo, mensaje, idCapilla, estado]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_comunicado($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresComunicadoRepository;

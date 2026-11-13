const FondoRepository = require('../../domain/ports/fondo-repository');
const { toDomain, toDomainList } = require('../mappers/fondo-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_FONDO_BASE = `
    SELECT * FROM vista_fondos f
`;

function buildWhereClause(specification) {
    if (!specification.aplicarAlcance) {
        return { clause: '', values: [] };
    }

    return {
        clause: 'WHERE f.id_capilla IS NULL OR f.id_capilla = $1',
        values: [specification.idCapillaAlcance]
    };
}

class PostgresFondoRepository extends FondoRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(`${SELECT_FONDO_BASE} ${clause} ORDER BY f.id_fondo ASC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query(`${SELECT_FONDO_BASE} WHERE f.id_fondo = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async crear({ nombre, descripcion, saldoActual, idCapilla }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_fondo($1, $2, $3, $4)', [nombre, descripcion, saldoActual, idCapilla]
        );
        return toDomain(result.rows[0]);
    }

    async actualizar(id, { nombre, descripcion, idCapilla }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_actualizar_fondo($1, $2, $3, $4)', [id, nombre, descripcion, idCapilla]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_fondo($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresFondoRepository;

const ActaRepository = require('../../domain/ports/acta-repository');
const { toDomain, toDomainList } = require('../mappers/acta-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_ACTA_BASE = `
    SELECT * FROM vista_actas a
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.idCapilla) {
        add('a.id_capilla = ?', specification.idCapilla);
    }

    if (specification.idCapillaAlcance !== undefined && specification.idCapillaAlcance !== null) {
        add('(a.id_capilla IS NULL OR a.id_capilla = ?)', specification.idCapillaAlcance);
    }

    if (specification.tipo) {
        add('a.tipo = ?', specification.tipo);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

const valoresActa = (datos) => [
    datos.titulo, datos.tipo, datos.idCapilla, datos.lugar, datos.descripcion,
    datos.asistentes, datos.fecha, datos.proximaReunion
];

class PostgresActaRepository extends ActaRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(`${SELECT_ACTA_BASE} ${clause} ORDER BY a.fecha DESC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query(`${SELECT_ACTA_BASE} WHERE a.id_acta = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async crear(datos) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_acta($1, $2, $3, $4, $5, $6, $7, $8, $9)', [...valoresActa(datos), datos.creadoPor]
        );
        return toDomain(result.rows[0]);
    }

    async actualizar(id, datos) {
        const result = await this.pool.query(
            'SELECT * FROM fn_actualizar_acta($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
            [id, ...valoresActa(datos), datos.estado]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_acta($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresActaRepository;

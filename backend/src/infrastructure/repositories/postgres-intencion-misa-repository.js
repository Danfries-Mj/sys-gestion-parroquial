const IntencionMisaRepository = require('../../domain/ports/intencion-misa-repository');
const { toDomain, toDomainList } = require('../mappers/intencion-misa-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_INTENCION_BASE = `
    SELECT * FROM vista_intenciones_misa i
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.idUsuario) {
        add('i.id_usuario = ?', specification.idUsuario);
    }

    if (specification.estado) {
        add('i.estado = ?', specification.estado);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

class PostgresIntencionMisaRepository extends IntencionMisaRepository {
    constructor(db) {
        super();
        this.db = db;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.db.query(`${SELECT_INTENCION_BASE} ${clause} ORDER BY i.fecha_deseada ASC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.db.query(`${SELECT_INTENCION_BASE} WHERE i.id_intencion = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async crear(datos) {
        const result = await this.db.query(
            'SELECT * FROM fn_crear_intencion_misa($1, $2, $3, $4, $5)',
            [datos.idUsuario, datos.nombreMencionar, datos.tipo, datos.fechaDeseada, datos.idEucaristia]
        );
        return toDomain(result.rows[0]);
    }

    async asignar(id, idEucaristia) {
        const result = await this.db.query('SELECT * FROM fn_asignar_intencion_misa($1, $2)', [id, idEucaristia]);
        return toDomain(result.rows[0]);
    }

    async rechazar(id) {
        const result = await this.db.query('SELECT * FROM fn_rechazar_intencion_misa($1)', [id]);
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.db, 'SELECT * FROM fn_eliminar_intencion_misa($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresIntencionMisaRepository;

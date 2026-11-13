const EventoRepository = require('../../domain/ports/evento-repository');
const { toDomain, toDomainList } = require('../mappers/evento-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_EVENTO_BASE = `
    SELECT * FROM vista_eventos e
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.idCapilla) {
        add('e.id_capilla = ?', specification.idCapilla);
    }

    if (specification.tipoAmbito) {
        add('e.tipo_ambito = ?', specification.tipoAmbito);
    }

    if (specification.estado) {
        add('e.estado = ?', specification.estado);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

/**
 * `db` puede ser el pool o un cliente dentro de una transacción: ambos
 * exponen query(sql, valores).
 */
class PostgresEventoRepository extends EventoRepository {
    constructor(db) {
        super();
        this.db = db;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.db.query(`${SELECT_EVENTO_BASE} ${clause} ORDER BY e.fecha ASC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.db.query(`${SELECT_EVENTO_BASE} WHERE e.id_evento = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async buscarPorIdParaActualizar(id) {
        const result = await this.db.query('SELECT * FROM eventos WHERE id_evento = $1 FOR UPDATE', [id]);
        return toDomain(result.rows[0]);
    }

    async buscarEucaristiaDuplicada(fecha, horaInicio, idExcluir = null) {
        const valores = [fecha, horaInicio];
        let condicionExcluir = '';

        if (idExcluir) {
            valores.push(idExcluir);
            condicionExcluir = `AND id_evento <> $${valores.length}`;
        }

        const result = await this.db.query(
            `SELECT * FROM eventos
             WHERE categoria = 'Eucaristia' AND fecha = $1 AND hora_inicio = $2 ${condicionExcluir}`,
            valores
        );
        return toDomain(result.rows[0]);
    }

    async crear(datos) {
        const result = await this.db.query(
            'SELECT * FROM fn_crear_evento($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)',
            [
                datos.nombre, datos.descripcion, datos.tipoAmbito, datos.categoria, datos.idCapilla,
                datos.fecha, datos.horaInicio, datos.horaFin, datos.lugar, datos.capacidad,
                datos.estado, datos.creadoPor
            ]
        );
        return toDomain(result.rows[0]);
    }

    async actualizar(id, datos) {
        const result = await this.db.query(
            'SELECT * FROM fn_actualizar_evento($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)',
            [
                id, datos.nombre, datos.descripcion, datos.tipoAmbito, datos.categoria, datos.idCapilla,
                datos.fecha, datos.horaInicio, datos.horaFin, datos.lugar, datos.capacidad, datos.estado
            ]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.db, 'SELECT * FROM fn_eliminar_evento($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresEventoRepository;

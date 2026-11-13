const EucaristiaRepository = require('../../domain/ports/eucaristia-repository');
const { toDomain, toDomainList } = require('../mappers/eucaristia-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_EUCARISTIA_BASE = `
    SELECT * FROM vista_eucaristias e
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

    if (specification.diaSemana) {
        add('e.dia_semana = ?', specification.diaSemana);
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
class PostgresEucaristiaRepository extends EucaristiaRepository {
    constructor(db) {
        super();
        this.db = db;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.db.query(
            `${SELECT_EUCARISTIA_BASE} ${clause} ORDER BY e.id_capilla ASC, e.hora_inicio ASC`, values
        );
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.db.query(`${SELECT_EUCARISTIA_BASE} WHERE e.id_eucaristia = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async buscarPorIdEventoParaActualizar(idEvento) {
        const result = await this.db.query(
            'SELECT * FROM eucaristias WHERE id_evento = $1 FOR UPDATE', [idEvento]
        );
        return toDomain(result.rows[0]);
    }

    async buscarDuplicada(idCapilla, diaSemana, horaInicio, idExcluir = null) {
        const valores = [idCapilla, diaSemana, horaInicio];
        let condicionExcluir = '';

        if (idExcluir) {
            valores.push(idExcluir);
            condicionExcluir = `AND id_eucaristia <> $${valores.length}`;
        }

        const result = await this.db.query(
            `SELECT * FROM eucaristias
             WHERE id_capilla = $1 AND dia_semana = $2 AND hora_inicio = $3
               AND estado <> 'Cancelada' ${condicionExcluir}`, valores
        );
        return toDomain(result.rows[0]);
    }

    async crear(datos) {
        const result = await this.db.query(
            'SELECT * FROM fn_crear_eucaristia($1, $2, $3, $4, $5, $6, $7, $8, $9)',
            [
                datos.idCapilla, datos.diaSemana, datos.fecha, datos.horaInicio, datos.horaFin,
                datos.idSacerdote, datos.estado, datos.idSolicitud ?? null, datos.idEvento ?? null
            ]
        );
        return toDomain(result.rows[0]);
    }

    async actualizar(id, datos) {
        const result = await this.db.query(
            'SELECT * FROM fn_actualizar_eucaristia($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
            [
                id, datos.idCapilla, datos.diaSemana, datos.fecha, datos.horaInicio, datos.horaFin,
                datos.idSacerdote, datos.estado, datos.idSolicitud ?? null, datos.idEvento ?? null
            ]
        );
        return toDomain(result.rows[0]);
    }

    /**
     * Marca como 'Realizada' toda eucaristía Activa/Programada cuya fecha ya pasó, o cuya
     * fecha es hoy pero su hora ya pasó (la lógica vive en la función de la base).
     */
    async marcarPasadasComoRealizadas() {
        const result = await this.db.query('SELECT * FROM fn_marcar_eucaristias_pasadas_realizadas()');
        return toDomainList(result.rows);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.db, 'SELECT * FROM fn_eliminar_eucaristia($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresEucaristiaRepository;

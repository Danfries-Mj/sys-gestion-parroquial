const InscripcionCatequesisRepository = require('../../domain/ports/inscripcion-catequesis-repository');
const ejecutarConAuditoria = require('../database/ejecutar-con-auditoria');
const { toDomain, toDomainList } = require('../mappers/inscripcion-catequesis-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_INSCRIPCION_BASE = `
    SELECT * FROM vista_inscripciones_catequesis i
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.idCapilla) {
        add('i.id_capilla = ?', specification.idCapilla);
    }

    if (specification.nivel) {
        add('i.nivel = ?', specification.nivel);
    }

    if (specification.estado) {
        add('i.estado = ?', specification.estado);
    }

    if (specification.idLaico) {
        add('i.id_laico = ?', specification.idLaico);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

class PostgresInscripcionCatequesisRepository extends InscripcionCatequesisRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(
            `${SELECT_INSCRIPCION_BASE} ${clause} ORDER BY i.fecha_solicitud DESC`, values
        );
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query(`${SELECT_INSCRIPCION_BASE} WHERE i.id_inscripcion = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    /**
     * Indica si el laico ya tiene una inscripción de ese nivel aprobada. Se levanta si esa
     * inscripción se rechaza (deja de estar 'Aprobada') o se elimina.
     */
    async existeAprobada(idLaico, nivel) {
        const result = await this.pool.query(
            `SELECT EXISTS (
                SELECT 1 FROM inscripciones_catequesis
                WHERE id_laico = $1 AND nivel = $2 AND estado = 'Aprobada'
            ) AS existe`,
            [idLaico, nivel]
        );
        return result.rows[0].existe;
    }

    async crear(datos) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_inscripcion_catequesis($1, $2, $3, $4, $5)',
            [datos.idLaico, datos.nivel, datos.idCapilla, datos.monto, datos.idDocumento || null]
        );
        return toDomain(result.rows[0]);
    }

    /** Al aprobar se confirma el pago; el trigger crea el inscrito y la auditoría registra al revisor. */
    async cambiarEstado(id, estado, idRevisor) {
        const pagoConfirmado = estado === 'Aprobada';
        return ejecutarConAuditoria(this.pool, idRevisor, async(client) => {
            const result = await client.query(
                'SELECT * FROM fn_cambiar_estado_inscripcion_catequesis($1, $2, $3, $4)',
                [id, estado, idRevisor, pagoConfirmado]
            );
            return toDomain(result.rows[0]);
        });
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_inscripcion_catequesis($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresInscripcionCatequesisRepository;

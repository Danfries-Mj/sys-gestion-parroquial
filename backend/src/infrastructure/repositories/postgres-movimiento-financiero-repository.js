const MovimientoFinancieroRepository = require('../../domain/ports/movimiento-financiero-repository');
const ejecutarConAuditoria = require('../database/ejecutar-con-auditoria');
const { toDomain, toDomainList } = require('../mappers/movimiento-financiero-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_MOVIMIENTO_BASE = `
    SELECT * FROM vista_movimientos_financieros m
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replaceAll('?', `$${values.length}`));
    };

    if (specification.idFondo) {
        add('m.id_fondo = ?', specification.idFondo);
    }

    if (specification.tipo) {
        add('m.tipo = ?', specification.tipo);
    }

    if (specification.fechaDesde) {
        add('m.fecha >= ?', specification.fechaDesde);
    }

    if (specification.fechaHasta) {
        add('m.fecha <= ?', specification.fechaHasta);
    }

    if (specification.aplicarAlcance) {
        if (specification.idCapillaAlcance === null || specification.idCapillaAlcance === undefined) {
            conditions.push('m.id_capilla IS NULL');
        } else {
            add('(m.id_capilla = ? OR m.id_capilla IS NULL)', specification.idCapillaAlcance);
        }
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

const valoresMovimiento = (datos) => [
    datos.tipo, datos.categoria, datos.descripcion, datos.idFondo, datos.monto, datos.fecha, datos.justificacion
];

/**
 * Las escrituras se hacen con `ejecutarConAuditoria`: el trigger de auditoría de
 * movimientos_financieros registra al usuario que hizo el cambio.
 */
class PostgresMovimientoFinancieroRepository extends MovimientoFinancieroRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(
            `${SELECT_MOVIMIENTO_BASE} ${clause} ORDER BY m.fecha DESC, m.id_movimiento DESC`, values
        );
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query(`${SELECT_MOVIMIENTO_BASE} WHERE m.id_movimiento = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async crear(datos, idUsuarioAuditoria) {
        return ejecutarConAuditoria(this.pool, idUsuarioAuditoria, async(client) => {
            const result = await client.query(
                'SELECT * FROM fn_crear_movimiento_financiero($1, $2, $3, $4, $5, $6, $7, $8)',
                [...valoresMovimiento(datos), datos.registradoPor]
            );
            return toDomain(result.rows[0]);
        });
    }

    async actualizar(id, datos, idUsuarioAuditoria) {
        return ejecutarConAuditoria(this.pool, idUsuarioAuditoria, async(client) => {
            const result = await client.query(
                'SELECT * FROM fn_actualizar_movimiento_financiero($1, $2, $3, $4, $5, $6, $7, $8)',
                [id, ...valoresMovimiento(datos)]
            );
            return toDomain(result.rows[0]);
        });
    }

    async eliminar(id, idUsuarioAuditoria) {
        return ejecutarConAuditoria(this.pool, idUsuarioAuditoria, async(client) => {
            const result = await consultarConReglas(client, 'SELECT * FROM fn_eliminar_movimiento_financiero($1)', [id]);
            return toDomain(result.rows[0]);
        });
    }
}

module.exports = PostgresMovimientoFinancieroRepository;

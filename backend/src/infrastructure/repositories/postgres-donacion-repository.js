const DonacionRepository = require('../../domain/ports/donacion-repository');
const ejecutarConAuditoria = require('../database/ejecutar-con-auditoria');
const { FONDOS_PARROQUIALES } = require('../../domain/rules/fondos-parroquiales');
const { toDomain, toDomainList } = require('../mappers/donacion-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_DONACION_BASE = `
    SELECT * FROM vista_donaciones d
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replaceAll('?', `$${values.length}`));
    };

    if (specification.idUsuario) {
        add('d.id_usuario = ?', specification.idUsuario);
    }

    if (specification.estado) {
        add('d.estado = ?', specification.estado);
    }

    if (specification.idCapillaTesorero !== undefined && specification.idCapillaTesorero !== null) {
        add(
            '((d.id_fondo IS NULL AND d.id_capilla = ?) OR (d.id_fondo IS NOT NULL AND d.fondo_id_capilla = ?))',
            specification.idCapillaTesorero
        );
    }

    if (specification.soloParroquiales) {
        add('(d.id_fondo IS NOT NULL AND d.fondo_nombre = ANY(?))', [...FONDOS_PARROQUIALES]);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

class PostgresDonacionRepository extends DonacionRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(`${SELECT_DONACION_BASE} ${clause} ORDER BY d.fecha DESC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query(`${SELECT_DONACION_BASE} WHERE d.id_donacion = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async crear({ idUsuario, idCapilla, fecha, monto, idDocumento, idFondo }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_donacion($1, $2, $3, $4, $5, $6)',
            [idUsuario, idCapilla, fecha, monto, idDocumento || null, idFondo || null]
        );
        return toDomain(result.rows[0]);
    }

    /**
     * Al aprobar, el trigger fn_registrar_movimiento_donacion crea el ingreso en el
     * fondo y registra como autor al revisor (`app.current_user_id`).
     */
    async cambiarEstado(id, estado, idUsuarioAuditoria) {
        return ejecutarConAuditoria(this.pool, idUsuarioAuditoria, async(client) => {
            const result = await client.query('SELECT * FROM fn_cambiar_estado_donacion($1, $2)', [id, estado]);
            return toDomain(result.rows[0]);
        });
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_donacion($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresDonacionRepository;

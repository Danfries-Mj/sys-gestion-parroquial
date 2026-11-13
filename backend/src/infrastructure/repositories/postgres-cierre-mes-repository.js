const CierreMesRepository = require('../../domain/ports/cierre-mes-repository');
const { toDomain, toDomainList } = require('../mappers/cierre-mes-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

function buildWhereClause(specification) {
    if (!specification.aplicarAlcance) {
        return { clause: '', values: [] };
    }

    return {
        clause: 'WHERE id_capilla IS NULL OR id_capilla = $1',
        values: [specification.idCapillaAlcance]
    };
}

class PostgresCierreMesRepository extends CierreMesRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(
            `SELECT * FROM vista_cierres_mes ${clause} ORDER BY anio DESC, mes DESC`, values
        );
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query('SELECT * FROM vista_cierres_mes WHERE id_cierre = $1', [id]);
        return toDomain(result.rows[0]);
    }

    async buscarPorPeriodo(mes, anio, idCapilla) {
        const result = await this.pool.query(
            `SELECT * FROM cierres_mes
             WHERE mes = $1 AND anio = $2 AND id_capilla IS NOT DISTINCT FROM $3`, [mes, anio, idCapilla]
        );
        return toDomain(result.rows[0]);
    }

    /**
     * Sin idCapilla: cierre parroquial, suma todos los fondos.
     * Con idCapilla: solo los movimientos de los fondos de esa capilla.
     */
    async calcularTotales(mes, anio, idCapilla) {
        const condiciones = ['EXTRACT(MONTH FROM m.fecha) = $1', 'EXTRACT(YEAR FROM m.fecha) = $2'];
        const valores = [mes, anio];

        if (idCapilla !== null && idCapilla !== undefined) {
            valores.push(idCapilla);
            condiciones.push(`f.id_capilla = $${valores.length}`);
        }

        const result = await this.pool.query(
            `SELECT
                COALESCE(SUM(m.monto) FILTER (WHERE m.tipo = 'Ingreso'), 0) AS total_ingresos,
                COALESCE(SUM(m.monto) FILTER (WHERE m.tipo = 'Egreso'), 0) AS total_egresos
             FROM movimientos_financieros m
             JOIN fondos f ON f.id_fondo = m.id_fondo
             WHERE ${condiciones.join(' AND ')}`, valores
        );

        const fila = result.rows[0];
        return { totalIngresos: fila.total_ingresos, totalEgresos: fila.total_egresos };
    }

    async crear({ mes, anio, totalIngresos, totalEgresos, generadoPor, idCapilla }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_cierre_mes($1, $2, $3, $4, $5, $6)',
            [mes, anio, totalIngresos, totalEgresos, generadoPor, idCapilla ?? null]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_cierre_mes($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresCierreMesRepository;

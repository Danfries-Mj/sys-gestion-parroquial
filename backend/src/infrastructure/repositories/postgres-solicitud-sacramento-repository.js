const SolicitudSacramentoRepository = require('../../domain/ports/solicitud-sacramento-repository');
const { toDomain, toDomainList } = require('../mappers/solicitud-sacramento-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_SOLICITUD_BASE = `
    SELECT * FROM vista_solicitudes_sacramento s
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.idUsuario) {
        add('s.id_usuario = ?', specification.idUsuario);
    }

    if (specification.sacramento) {
        add('s.sacramento = ?', specification.sacramento);
    }

    if (specification.sacramentos?.length) {
        add('s.sacramento = ANY(?)', specification.sacramentos);
    }

    if (specification.estado) {
        add('s.estado = ?', specification.estado);
    }

    if (specification.idCapilla) {
        add('s.id_capilla = ?', specification.idCapilla);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

class PostgresSolicitudSacramentoRepository extends SolicitudSacramentoRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(`${SELECT_SOLICITUD_BASE} ${clause} ORDER BY s.fecha_solicitud DESC`, values);
        return toDomainList(result.rows);
    }

    /** Solicitud con sus beneficiarios. */
    async buscarPorId(id) {
        const result = await this.pool.query(`${SELECT_SOLICITUD_BASE} WHERE s.id_solicitud = $1`, [id]);
        if (!result.rows[0]) {
            return null;
        }

        const beneficiarios = await this.pool.query(
            'SELECT * FROM vista_beneficiarios_solicitud WHERE id_solicitud = $1', [id]
        );
        return toDomain(result.rows[0], beneficiarios.rows);
    }

    /**
     * Solicitud Pendiente de ese sacramento cuyo beneficiario es esta persona: la que
     * depende de un certificado que el Sacerdote acaba de rechazar.
     */
    async buscarPendientePorBeneficiario(idPersona, sacramento) {
        const result = await this.pool.query(
            `${SELECT_SOLICITUD_BASE}
             WHERE s.estado = 'Pendiente'
               AND s.sacramento = $2
               AND s.id_solicitud IN (
                   SELECT b.id_solicitud FROM beneficiarios_solicitud b WHERE b.id_persona = $1
               )
             ORDER BY s.fecha_solicitud DESC
             LIMIT 1`,
            [idPersona, sacramento]
        );
        return toDomain(result.rows[0]);
    }

    /**
     * Indica si la cédula ya es beneficiaria de una solicitud de ese sacramento en estado
     * 'Atendida'. Se levanta sola si esa solicitud se rechaza o se elimina.
     */
    async existeAtendidaPorCedula(cedula, sacramento) {
        const result = await this.pool.query(
            `SELECT EXISTS (
                SELECT 1
                FROM vista_solicitudes_sacramento s
                JOIN vista_beneficiarios_solicitud b ON b.id_solicitud = s.id_solicitud
                WHERE b.cedula = $1 AND s.sacramento = $2 AND s.estado = 'Atendida'
            ) AS existe`,
            [cedula, sacramento]
        );
        return result.rows[0].existe;
    }

    /**
     * La función de la base crea la solicitud y sus beneficiarios en una sola
     * sentencia; el trigger fn_validar_solicitud_duplicada puede rechazarla.
     */
    async crearConBeneficiarios(datos, beneficiarios) {
        const result = await consultarConReglas(this.pool,
            'SELECT fn_crear_solicitud_con_beneficiarios($1, $2, $3, $4, $5, $6) AS resultado',
            [datos.idUsuario, datos.sacramento, datos.modalidad, datos.idCapilla, datos.idDocumento, JSON.stringify(beneficiarios)]
        );
        return toDomain(result.rows[0].resultado);
    }

    async asignar(id, datos) {
        const result = await this.pool.query(
            'SELECT * FROM fn_asignar_solicitud_sacramento($1, $2, $3, $4, $5)',
            [id, datos.fechaAsignada, datos.horaInicio, datos.horaFin, datos.idCapilla]
        );
        return toDomain(result.rows[0]);
    }

    async aprobar(id) {
        const result = await this.pool.query('SELECT * FROM fn_aprobar_solicitud_sacramento($1)', [id]);
        return toDomain(result.rows[0]);
    }

    async rechazar(id) {
        const result = await this.pool.query('SELECT * FROM fn_rechazar_solicitud_sacramento($1)', [id]);
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_solicitud_sacramento($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresSolicitudSacramentoRepository;

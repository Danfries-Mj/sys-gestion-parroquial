const InscritoCatequesisRepository = require('../../domain/ports/inscrito-catequesis-repository');
const { toDomain, toDomainList } = require('../mappers/inscrito-catequesis-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_INSCRITO_BASE = `
    SELECT * FROM vista_inscritos_catequesis ic
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.idCapilla) {
        add('ic.id_capilla = ?', specification.idCapilla);
    }

    if (specification.nivel) {
        add('ic.nivel = ?', specification.nivel);
    }

    if (specification.estado) {
        add('ic.estado = ?', specification.estado);
    }

    if (specification.nombre) {
        add('ic.nombres ILIKE ?', `%${specification.nombre}%`);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

/**
 * `db` puede ser el pool o un cliente dentro de una transacción.
 */
class PostgresInscritoCatequesisRepository extends InscritoCatequesisRepository {
    constructor(db) {
        super();
        this.db = db;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.db.query(`${SELECT_INSCRITO_BASE} ${clause} ORDER BY ic.nombres ASC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.db.query(`${SELECT_INSCRITO_BASE} WHERE ic.id_inscrito = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    async buscarPorIdParaActualizar(id) {
        const result = await this.db.query(
            'SELECT * FROM inscritos_catequesis WHERE id_inscrito = $1 FOR UPDATE', [id]
        );
        return toDomain(result.rows[0]);
    }

    /**
     * Inscrito Pendiente de ese nivel para esa cédula: el que quedó esperando a que el
     * Sacerdote valide su certificado prerrequisito.
     */
    async buscarPendientePorCedula(cedula, nivel) {
        const result = await this.db.query(
            `${SELECT_INSCRITO_BASE} WHERE ic.cedula = $1 AND ic.nivel = $2 AND ic.estado = 'Pendiente'`,
            [cedula, nivel]
        );
        return toDomain(result.rows[0]);
    }

    /** El trigger fn_validar_catequista puede rechazar el catequista asignado. */
    async crear(datos) {
        const result = await consultarConReglas(this.db,
            'SELECT * FROM fn_crear_inscrito_catequesis($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
            [
                datos.idInscripcion, datos.cedula, datos.nombres, datos.nivel, datos.idCapilla,
                datos.idCatequista, datos.fechaInscripcion, datos.monto, datos.comprobante, datos.estado
            ]
        );
        return toDomain(result.rows[0]);
    }

    async actualizar(id, datos) {
        const result = await consultarConReglas(this.db,
            'SELECT * FROM fn_actualizar_inscrito_catequesis($1, $2, $3)', [id, datos.idCatequista, datos.estado]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.db, 'SELECT * FROM fn_eliminar_inscrito_catequesis($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresInscritoCatequesisRepository;

const CertificadoRepository = require('../../domain/ports/certificado-repository');
const { toDomain, toDomainList } = require('../mappers/certificado-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

const SELECT_CERTIFICADO_BASE = `
    SELECT * FROM vista_certificados cert
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.idPersona) {
        add('cert.id_persona = ?', specification.idPersona);
    }

    if (specification.tipo) {
        add('cert.tipo = ?', specification.tipo);
    }

    if (specification.estado) {
        add('cert.estado = ?', specification.estado);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

class PostgresCertificadoRepository extends CertificadoRepository {
    constructor(db) {
        super();
        this.db = db;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.db.query(`${SELECT_CERTIFICADO_BASE} ${clause} ORDER BY cert.fecha_solicitud DESC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.db.query(`${SELECT_CERTIFICADO_BASE} WHERE cert.id_certificado = $1`, [id]);
        return toDomain(result.rows[0]);
    }

    /** Certificado de ese tipo ya emitido para la persona (el más reciente), o null. */
    async buscarEmitido(idPersona, tipo) {
        const result = await this.db.query(
            `${SELECT_CERTIFICADO_BASE}
             WHERE cert.id_persona = $1
               AND cert.tipo = $2
               AND cert.estado = 'Emitido'
             ORDER BY cert.fecha_emision DESC
             LIMIT 1`, [idPersona, tipo]
        );
        return toDomain(result.rows[0]);
    }

    async crear(datos) {
        const result = await this.db.query(
            'SELECT * FROM fn_crear_certificado($1, $2, $3, $4, $5, $6, $7, $8)',
            [
                datos.idPersona, datos.tipo, datos.idCapilla, datos.archivoNombre || null, datos.archivoUrl || null,
                datos.mimeType || null, datos.estado || 'Pendiente', datos.fechaEmision || null
            ]
        );
        return toDomain(result.rows[0]);
    }

    async emitir(id, datos) {
        const result = await this.db.query(
            'SELECT * FROM fn_emitir_certificado($1, $2, $3, $4, $5)',
            [id, datos.fechaEmision, datos.archivoUrl, datos.archivoNombre, datos.mimeType]
        );
        return toDomain(result.rows[0]);
    }

    async rechazar(id) {
        const result = await this.db.query('SELECT * FROM fn_rechazar_certificado($1)', [id]);
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.db, 'SELECT * FROM fn_eliminar_certificado($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresCertificadoRepository;

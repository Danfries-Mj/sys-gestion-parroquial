const BeneficiarioSolicitudRepository = require('../../domain/ports/beneficiario-solicitud-repository');
const { toDomain, toDomainList } = require('../mappers/beneficiario-solicitud-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

class PostgresBeneficiarioSolicitudRepository extends BeneficiarioSolicitudRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async listarPorSolicitud(idSolicitud) {
        const result = await this.pool.query(
            'SELECT * FROM vista_beneficiarios_solicitud WHERE id_solicitud = $1', [idSolicitud]
        );
        return toDomainList(result.rows);
    }

    async crear(datos) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_beneficiario_solicitud($1, $2, $3, $4, $5, $6, $7)',
            [
                datos.idSolicitud, datos.rolBeneficiario, datos.nombres, datos.apellidos,
                datos.cedula, datos.telefono || null, datos.idPersona
            ]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_beneficiario_solicitud($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresBeneficiarioSolicitudRepository;

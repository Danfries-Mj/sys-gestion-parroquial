const DocumentoRepository = require('../../domain/ports/documento-repository');
const { toDomain, toDomainList } = require('../mappers/documento-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

class PostgresDocumentoRepository extends DocumentoRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const values = [];
        let clause = '';

        if (specification.idUsuario) {
            values.push(specification.idUsuario);
            clause = 'WHERE id_usuario = $1';
        }

        const result = await this.pool.query(`SELECT * FROM vista_documentos ${clause} ORDER BY fecha_subida DESC`, values);
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query('SELECT * FROM vista_documentos WHERE id_documento = $1', [id]);
        return toDomain(result.rows[0]);
    }

    async crear(datos) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_documento($1, $2, $3, $4, $5)',
            [datos.idUsuario, datos.tipo, datos.archivoNombre, datos.archivoUrl, datos.mimeType]
        );
        return toDomain(result.rows[0]);
    }

    async actualizarNombre(id, archivoNombre) {
        const result = await this.pool.query('SELECT * FROM fn_actualizar_nombre_documento($1, $2)', [id, archivoNombre]);
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_documento($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresDocumentoRepository;

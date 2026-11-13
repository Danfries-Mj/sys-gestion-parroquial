const CapillaRepository = require('../../domain/ports/capilla-repository');
const { toDomain, toDomainList } = require('../mappers/capilla-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

class PostgresCapillaRepository extends CapillaRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async listar() {
        const result = await this.pool.query('SELECT * FROM vista_capillas ORDER BY id_capilla ASC');
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query('SELECT * FROM vista_capillas WHERE id_capilla = $1', [id]);
        return toDomain(result.rows[0]);
    }

    async crear({ nombre, direccion, telefono }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_capilla($1, $2, $3)', [nombre, direccion, telefono]
        );
        return toDomain(result.rows[0]);
    }

    async actualizar(id, { nombre, direccion, telefono, activa }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_actualizar_capilla($1, $2, $3, $4, $5)', [id, nombre, direccion, telefono, activa]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_capilla($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresCapillaRepository;

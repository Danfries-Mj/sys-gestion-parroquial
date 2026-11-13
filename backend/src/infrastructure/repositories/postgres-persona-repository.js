const PersonaRepository = require('../../domain/ports/persona-repository');
const { toDomain, toDomainList } = require('../mappers/persona-persistence.mapper');
const { consultarConReglas } = require('../database/errores-postgres');

class PostgresPersonaRepository extends PersonaRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async listar() {
        const result = await this.pool.query('SELECT * FROM vista_persona ORDER BY id_persona ASC');
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query('SELECT * FROM vista_persona WHERE id_persona = $1', [id]);
        return toDomain(result.rows[0]);
    }

    async buscarPorCedula(cedula) {
        const result = await this.pool.query('SELECT * FROM vista_persona WHERE cedula = $1', [cedula]);
        return toDomain(result.rows[0]);
    }

    async crear({ cedula, nombres, apellidos, telefono }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_persona($1, $2, $3, $4)', [cedula, nombres, apellidos, telefono]
        );
        return toDomain(result.rows[0]);
    }

    async actualizar(id, { nombres, apellidos, telefono }) {
        const result = await this.pool.query(
            'SELECT * FROM fn_actualizar_persona($1, $2, $3, $4)', [id, nombres, apellidos, telefono]
        );
        return toDomain(result.rows[0]);
    }

    async eliminar(id) {
        const result = await consultarConReglas(this.pool, 'SELECT * FROM fn_eliminar_persona($1)', [id]);
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresPersonaRepository;

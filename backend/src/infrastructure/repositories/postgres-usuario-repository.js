const UsuarioRepository = require('../../domain/ports/usuario-repository');
const ejecutarConAuditoria = require('../database/ejecutar-con-auditoria');
const { toDomain, toDomainList, toCredenciales } = require('../mappers/usuario-persistence.mapper');

const SELECT_USUARIO_BASE = `
    SELECT * FROM vista_usuarios u
`;

const SELECT_CREDENCIALES = `
    SELECT u.*, p.cedula, p.nombres, p.apellidos, p.telefono
    FROM usuarios u
    JOIN persona p ON p.id_persona = u.id_persona
`;

function buildWhereClause(specification) {
    const conditions = [];
    const values = [];

    const add = (condition, value) => {
        values.push(value);
        conditions.push(condition.replace('?', `$${values.length}`));
    };

    if (specification.rol) {
        add('u.rol = ?', specification.rol);
    }

    if (specification.idCapilla) {
        add('u.id_capilla = ?', specification.idCapilla);
    }

    // Se compara contra undefined y no por valor de verdad: activo es booleano y
    // { activo: false } es un filtro válido (listar usuarios desactivados).
    if (specification.activo !== undefined) {
        add('u.activo = ?', specification.activo);
    }

    return {
        clause: conditions.length ? `WHERE ${conditions.join(' AND ')}` : '',
        values
    };
}

class PostgresUsuarioRepository extends UsuarioRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async buscar(specification) {
        const { clause, values } = buildWhereClause(specification);
        const result = await this.pool.query(
            `${SELECT_USUARIO_BASE} ${clause} ORDER BY u.id_usuario ASC`, values
        );
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.pool.query(
            `${SELECT_USUARIO_BASE} WHERE u.id_usuario = $1`, [id]
        );
        return toDomain(result.rows[0]);
    }

    async buscarPorCedula(cedula) {
        const result = await this.pool.query(
            `${SELECT_USUARIO_BASE} WHERE u.cedula = $1`, [cedula]
        );
        return toDomain(result.rows[0]);
    }

    /** Cuenta de usuario asociada a una persona (si la tiene). */
    async buscarPorPersona(idPersona) {
        const result = await this.pool.query(
            `SELECT id_usuario, id_persona, correo, rol, id_capilla, activo
             FROM usuarios
             WHERE id_persona = $1`, [idPersona]
        );
        return toDomain(result.rows[0]);
    }

    async buscarPorCorreo(correo) {
        const result = await this.pool.query(`${SELECT_CREDENCIALES} WHERE u.correo = $1`, [correo]);
        return toDomain(result.rows[0]);
    }

    async buscarCredencialesPorCorreo(correo) {
        const result = await this.pool.query(`${SELECT_CREDENCIALES} WHERE u.correo = $1`, [correo]);
        return toCredenciales(result.rows[0]);
    }

    async buscarCredencialesPorId(id) {
        const result = await this.pool.query(`${SELECT_CREDENCIALES} WHERE u.id_usuario = $1`, [id]);
        return toCredenciales(result.rows[0]);
    }

    async guardarCodigoRecuperacion(id, codigoHash, expira) {
        await this.pool.query(
            'SELECT fn_guardar_codigo_recuperacion($1, $2, $3)',
            [id, codigoHash, expira]
        );
    }

    async actualizarContrasenaYLimpiarCodigo(id, contrasenaHash) {
        await this.pool.query(
            'SELECT fn_actualizar_contrasena_y_limpiar_codigo($1, $2)',
            [id, contrasenaHash]
        );
    }

    async crearConPersona(datos, idUsuarioCreador) {
        return ejecutarConAuditoria(this.pool, idUsuarioCreador, async(client) => {
            const result = await client.query(
                `SELECT fn_crear_usuario_con_persona($1, $2, $3, $4, $5, $6, $7, $8, $9) AS resultado`,
                [
                    datos.idPersonaExistente ?? null, datos.cedula, datos.nombres, datos.apellidos,
                    datos.telefono, datos.correo, datos.contrasenaHash, datos.rol, datos.idCapilla
                ]
            );
            return toDomain(result.rows[0].resultado);
        });
    }

    async actualizar(id, datos, idUsuarioEditor) {
        return ejecutarConAuditoria(this.pool, idUsuarioEditor, async(client) => {
            const result = await client.query(
                'SELECT * FROM fn_actualizar_usuario($1, $2, $3, $4)',
                [id, datos.rol, datos.idCapilla, datos.activo]
            );
            return toDomain(result.rows[0]);
        });
    }

    async actualizarPerfil(id, datos) {
        const result = await this.pool.query(
            'SELECT * FROM fn_actualizar_perfil_usuario($1, $2, $3, $4, $5, $6)',
            [id, datos.nombres, datos.apellidos, datos.telefono, datos.correo, datos.contrasenaHash || null]
        );
        return toDomain(result.rows[0]);
    }

    async cambiarEstado(id, activo, idUsuarioEditor) {
        return ejecutarConAuditoria(this.pool, idUsuarioEditor, async(client) => {
            const result = await client.query(
                'SELECT * FROM fn_cambiar_estado_usuario($1, $2)',
                [id, activo]
            );
            return toDomain(result.rows[0]);
        });
    }
}

module.exports = PostgresUsuarioRepository;

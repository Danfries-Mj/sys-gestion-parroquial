const NotificacionRepository = require('../../domain/ports/notificacion-repository');
const withTransaction = require('../database/with-transaction');
const { toDomain, toDomainList } = require('../mappers/notificacion-persistence.mapper');

class PostgresNotificacionRepository extends NotificacionRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async listarPorUsuario(idUsuario, soloPendientes = false) {
        const filtroPendientes = soloPendientes ? ' AND leida = false' : '';
        const result = await this.pool.query(
            `SELECT * FROM vista_notificaciones WHERE id_usuario = $1${filtroPendientes}
             ORDER BY fecha_creacion DESC LIMIT 50`, [idUsuario]
        );
        return toDomainList(result.rows);
    }

    async contarPendientes(idUsuario) {
        const result = await this.pool.query(
            'SELECT COUNT(*) AS pendientes FROM vista_notificaciones WHERE id_usuario = $1 AND leida = false',
            [idUsuario]
        );
        return parseInt(result.rows[0].pendientes, 10);
    }

    async crear(idUsuario, titulo, mensaje) {
        const result = await this.pool.query(
            'SELECT * FROM fn_crear_notificacion($1, $2, $3)', [idUsuario, titulo, mensaje]
        );
        return toDomain(result.rows[0]);
    }

    /**
     * Envío a varios destinatarios en una sola transacción (withTransaction del
     * taller): si una inserción falla, ROLLBACK deja sin efecto las anteriores.
     * Se insertan en orden, así que los ids siguen el orden de los destinatarios.
     */
    async crearVarias(idsUsuario, titulo, mensaje) {
        if (!idsUsuario.length) return [];

        return withTransaction(this.pool, async(client) => {
            const creadas = [];
            for (const idUsuario of idsUsuario) {
                const result = await client.query(
                    'SELECT * FROM fn_crear_notificacion($1, $2, $3)', [idUsuario, titulo, mensaje]
                );
                creadas.push(toDomain(result.rows[0]));
            }
            return creadas;
        });
    }

    async marcarLeida(idNotificacion, idUsuario) {
        const result = await this.pool.query(
            'SELECT * FROM fn_marcar_notificacion_leida($1, $2)', [idNotificacion, idUsuario]
        );
        return toDomain(result.rows[0]);
    }

    async marcarTodasLeidas(idUsuario) {
        const result = await this.pool.query('SELECT * FROM fn_marcar_todas_notificaciones_leidas($1)', [idUsuario]);
        return toDomainList(result.rows);
    }
}

module.exports = PostgresNotificacionRepository;

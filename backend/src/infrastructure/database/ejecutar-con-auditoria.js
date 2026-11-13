const withTransaction = require('./with-transaction');

/**
 * Ejecuta `work(client)` en una transacción y antes informa a PostgreSQL qué
 * usuario hace el cambio (`app.current_user_id`, válido solo dentro de esta
 * transacción), para que los triggers de auditoría lo registren.
 */
async function ejecutarConAuditoria(pool, idUsuario, work) {
    return withTransaction(pool, async(client) => {
        if (idUsuario) {
            await client.query(
                `SELECT set_config('app.current_user_id', $1, true)`, [String(idUsuario)]
            );
        }
        return work(client);
    });
}

module.exports = ejecutarConAuditoria;

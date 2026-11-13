const { log } = require('./trace');

/**
 * Logger de TypeORM del taller: cada SQL queda como línea JSON con el requestId
 * de la petición (AsyncLocalStorage), igual que el resto de las trazas.
 */
class TypeOrmTraceLogger {
    logQuery(query) { log('sql_query', { sql: query }); }
    logQueryError() { log('sql_error'); }
    logQuerySlow(time, query) {
        log('sql_slow', { durationMs: time, sql: query });
    }
    // A diferencia del taller (que los deja vacíos), los mensajes de migraciones sí
    // se registran: TypeORM informa por aquí qué migración está aplicada ([X]) o
    // pendiente ([ ]), así que `npm run db:show` y `npm run db:run` lo muestran.
    logSchemaBuild(message) { log('migration', { message }); }
    logMigration(message) { log('migration', { message }); }
    log() {}
}

module.exports = TypeOrmTraceLogger;

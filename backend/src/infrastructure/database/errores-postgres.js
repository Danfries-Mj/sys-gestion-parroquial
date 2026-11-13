const ErrorNegocio = require('../../domain/errors/error-negocio');

// SQLSTATE de RAISE EXCEPTION en PL/pgSQL: la base rechazó la operación por una
// regla de negocio (por ejemplo, fn_validar_catequista o fn_validar_solicitud_duplicada).
const RAISE_EXCEPTION = 'P0001';

// SQLSTATE de violación de clave foránea. PostgreSQL usa el mismo código al
// insertar una referencia inexistente y al borrar un registro referenciado; el
// texto del error los distingue ("update or delete on table ...").
const FOREIGN_KEY_VIOLATION = '23503';
const ES_BORRADO_REFERENCIADO = /^update or delete on table/;

const MENSAJE_REGISTROS_RELACIONADOS = 'No se puede eliminar: tiene registros relacionados';

/**
 * Convierte en ErrorNegocio (400) los dos rechazos de la base que el usuario puede
 * entender y corregir:
 * - una regla de negocio de un trigger o función (conserva su mensaje), y
 * - el intento de eliminar un registro que otros todavía referencian.
 * Cualquier otro error se propaga sin cambios y, si llega al middleware,
 * responde 500 genérico (D-15).
 */
function traducirErrorPostgres(error) {
    if (error && error.code === RAISE_EXCEPTION) {
        return new ErrorNegocio(error.message);
    }
    if (error && error.code === FOREIGN_KEY_VIOLATION && ES_BORRADO_REFERENCIADO.test(error.message)) {
        return new ErrorNegocio(MENSAJE_REGISTROS_RELACIONADOS);
    }
    return error;
}

/** Ejecuta la consulta y traduce los rechazos de la base que son errores de negocio. */
async function consultarConReglas(db, sql, valores) {
    try {
        return await db.query(sql, valores);
    } catch (error) {
        throw traducirErrorPostgres(error);
    }
}

module.exports = { traducirErrorPostgres, consultarConReglas, MENSAJE_REGISTROS_RELACIONADOS };

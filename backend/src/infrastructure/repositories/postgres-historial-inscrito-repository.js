const HistorialInscritoRepository = require('../../domain/ports/historial-inscrito-repository');
const { toDomain, toDomainList } = require('../mappers/historial-inscrito-persistence.mapper');

/**
 * `db` puede ser el pool o un cliente dentro de una transacción.
 */
class PostgresHistorialInscritoRepository extends HistorialInscritoRepository {
    constructor(db) {
        super();
        this.db = db;
    }

    async listarPorInscrito(idInscrito) {
        const result = await this.db.query(
            `SELECT * FROM vista_historial_inscrito
             WHERE id_inscrito = $1
             ORDER BY fecha_cambio DESC`, [idInscrito]
        );
        return toDomainList(result.rows);
    }

    async buscarPorId(id) {
        const result = await this.db.query('SELECT * FROM vista_historial_inscrito WHERE id_historial = $1', [id]);
        return toDomain(result.rows[0]);
    }

    async crear(datos) {
        const result = await this.db.query(
            'SELECT * FROM fn_crear_historial_inscrito($1, $2, $3, $4, $5)',
            [datos.idInscrito, datos.comprobante, datos.estadoAnterior, datos.estadoNuevo, datos.nota]
        );
        return toDomain(result.rows[0]);
    }
}

module.exports = PostgresHistorialInscritoRepository;

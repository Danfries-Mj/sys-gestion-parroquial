const EstadisticasRepository = require('../../domain/ports/estadisticas-repository');

/**
 * Conteos públicos de la página "Sobre Nosotros" (solo números agregados):
 * capillas activas, catequizandos con una inscripción Activa (por cédula) y
 * catequistas activos.
 */
class PostgresEstadisticasRepository extends EstadisticasRepository {
    constructor(pool) {
        super();
        this.pool = pool;
    }

    async obtenerPublicas() {
        const result = await this.pool.query('SELECT * FROM vista_estadisticas_publicas');
        const fila = result.rows[0];

        return Object.freeze({
            capillas: parseInt(fila.capillas, 10),
            catequizandos: parseInt(fila.catequizandos, 10),
            catequistas: parseInt(fila.catequistas, 10)
        });
    }
}

module.exports = PostgresEstadisticasRepository;

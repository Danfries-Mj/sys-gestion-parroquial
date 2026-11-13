/**
 * Dentro de la unidad de trabajo de eventos, la regla "Ya hay una eucaristía
 * asignada a esta hora" busca en eventos por fecha y hora_inicio, y la tabla solo
 * tiene índice por id_evento. Este índice evita recorrer toda la tabla en esa
 * consulta. (La búsqueda de la eucaristía por id_evento ya tiene el índice de su
 * restricción UNIQUE en el respaldo.)
 *
 * Es idempotente, como la migración de prerrequisitos del taller: si el índice ya
 * existe, no cambia nada. No modifica datos ni el comportamiento de la API.
 */
class AddIndiceEventosFechaHora1794528000000 {
    async up(queryRunner) {
        await queryRunner.query(
            'CREATE INDEX IF NOT EXISTS idx_eventos_fecha_hora_inicio ON eventos (fecha, hora_inicio)'
        );
    }

    async down(queryRunner) {
        await queryRunner.query('DROP INDEX IF EXISTS idx_eventos_fecha_hora_inicio');
    }
}

module.exports = { AddIndiceEventosFechaHora1794528000000 };

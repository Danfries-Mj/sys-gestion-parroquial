/**
 * Puerto de la unidad de trabajo de inscritos.
 *
 * run(trabajo) ejecuta `trabajo({ inscritoRepository, historialInscritoRepository })`
 * dentro de una sola transacción (COMMIT si termina, ROLLBACK si lanza un error).
 */
class InscritosTransaction {
    async run(_trabajo) {
        throw new Error('InscritosTransaction.run debe ser implementado');
    }
}

module.exports = InscritosTransaction;

const { validarNoFinalizadoConCertificado } = require('./reglas-inscrito');

class ActualizarInscritoCatequesis {
    constructor(inscritosTransaction, personaRepository, certificadoRepository, log) {
        this.inscritosTransaction = inscritosTransaction;
        this.personaRepository = personaRepository;
        this.certificadoRepository = certificadoRepository;
        this.log = log;
    }

    /**
     * El cambio de estado y su registro en el historial se guardan en una sola
     * transacción. Concurrencia pesimista: el inscrito se lee con bloqueo (FOR UPDATE),
     * así dos cambios simultáneos no registran el mismo estado anterior.
     */
    execute(id, datos) {
        return this.inscritosTransaction.run(async({ inscritoRepository, historialInscritoRepository }) => {
            const actual = await inscritoRepository.buscarPorIdParaActualizar(id);
            this.log('inscrito_bloqueado', { idInscrito: id, encontrado: Boolean(actual) });

            if (!actual) {
                return null;
            }

            await validarNoFinalizadoConCertificado(this.personaRepository, this.certificadoRepository, actual);

            const actualizado = await inscritoRepository.actualizar(id, {
                idCatequista: datos.idCatequista || null,
                estado: datos.estado
            });
            this.log('inscrito_escrito_pendiente');

            if (actual.cambiaDeEstado(datos.estado)) {
                await historialInscritoRepository.crear({
                    idInscrito: id,
                    comprobante: actual.comprobante,
                    estadoAnterior: actual.estado,
                    estadoNuevo: datos.estado,
                    nota: datos.nota || 'Actualización de estado'
                });
                this.log('historial_escrito_pendiente');
            }

            return actualizado;
        });
    }
}

module.exports = ActualizarInscritoCatequesis;

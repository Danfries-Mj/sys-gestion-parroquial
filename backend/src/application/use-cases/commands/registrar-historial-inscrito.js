class RegistrarHistorialInscrito {
    constructor(historialInscritoRepository) {
        this.historialInscritoRepository = historialInscritoRepository;
    }

    execute(datos) {
        return this.historialInscritoRepository.crear({
            idInscrito: datos.idInscrito,
            comprobante: datos.comprobante,
            estadoAnterior: datos.estadoAnterior,
            estadoNuevo: datos.estadoNuevo,
            nota: datos.nota
        });
    }
}

module.exports = RegistrarHistorialInscrito;

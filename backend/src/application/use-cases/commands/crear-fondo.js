class CrearFondo {
    constructor(fondoRepository) {
        this.fondoRepository = fondoRepository;
    }

    execute(datos) {
        return this.fondoRepository.crear({
            nombre: datos.nombre,
            descripcion: datos.descripcion,
            saldoActual: datos.saldoActual || 0,
            idCapilla: datos.idCapilla || null
        });
    }
}

module.exports = CrearFondo;

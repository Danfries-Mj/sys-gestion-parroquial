class ObtenerEstadisticasPublicas {
    constructor(estadisticasRepository) {
        this.estadisticasRepository = estadisticasRepository;
    }

    execute() {
        return this.estadisticasRepository.obtenerPublicas();
    }
}

module.exports = ObtenerEstadisticasPublicas;

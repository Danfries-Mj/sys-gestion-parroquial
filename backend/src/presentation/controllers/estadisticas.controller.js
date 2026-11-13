class EstadisticasController {
    constructor(obtenerEstadisticasPublicas) {
        this.obtenerEstadisticasPublicas = obtenerEstadisticasPublicas;
    }

    listarPublicas = async(req, res, next) => {
        try {
            const estadisticas = await this.obtenerEstadisticasPublicas.execute();
            res.json({ mensaje: 'Estadísticas públicas obtenidas correctamente', estadisticas });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = EstadisticasController;

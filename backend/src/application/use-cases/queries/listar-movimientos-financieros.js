const MovimientoFinancieroSpecification = require('../../../domain/specifications/movimiento-financiero-specification');
const { tieneAlcancePorCapilla } = require('../../../domain/rules/alcance-financiero');

class ListarMovimientosFinancieros {
    constructor(movimientoFinancieroRepository) {
        this.movimientoFinancieroRepository = movimientoFinancieroRepository;
    }

    execute(filtros, usuarioActual) {
        const conAlcance = tieneAlcancePorCapilla(usuarioActual);

        return this.movimientoFinancieroRepository.buscar(new MovimientoFinancieroSpecification({
            idFondo: filtros.idFondo,
            tipo: filtros.tipo,
            fechaDesde: filtros.fechaDesde,
            fechaHasta: filtros.fechaHasta,
            aplicarAlcance: conAlcance,
            idCapillaAlcance: conAlcance ? usuarioActual.id_capilla : undefined
        }));
    }
}

module.exports = ListarMovimientosFinancieros;

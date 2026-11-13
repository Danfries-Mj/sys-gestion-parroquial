const { sinPermiso } = require('../../../domain/errors/sin-permiso');
const { puedeEditarMovimientoDeFondo } = require('../../../domain/rules/alcance-financiero');
const { validarTipoMovimiento } = require('../../../domain/rules/movimientos');

class ActualizarMovimientoFinanciero {
    constructor(movimientoFinancieroRepository, fondoRepository, notificarTesoreroPorMovimiento) {
        this.movimientoFinancieroRepository = movimientoFinancieroRepository;
        this.fondoRepository = fondoRepository;
        this.notificarTesoreroPorMovimiento = notificarTesoreroPorMovimiento;
    }

    async execute(id, datos, usuarioActual) {
        const actual = await this.movimientoFinancieroRepository.buscarPorId(id);
        if (!actual) return null;

        // Se valida el fondo de origen y el de destino (el movimiento puede cambiar de fondo).
        const fondoActual = await this.fondoRepository.buscarPorId(actual.idFondo);
        const fondoDestino = await this.fondoRepository.buscarPorId(Number(datos.idFondo));

        if (!puedeEditarMovimientoDeFondo(usuarioActual, fondoActual) ||
            !puedeEditarMovimientoDeFondo(usuarioActual, fondoDestino)) {
            throw sinPermiso('No tiene permisos para editar movimientos de este fondo');
        }

        validarTipoMovimiento(datos.tipo);

        const movimiento = await this.movimientoFinancieroRepository.actualizar(id, datos, usuarioActual.id_usuario);

        if (usuarioActual.rol === 'Sacerdote') {
            await this.notificarTesoreroPorMovimiento.execute(movimiento, fondoDestino, 'modificó');
        }

        return movimiento;
    }
}

module.exports = ActualizarMovimientoFinanciero;

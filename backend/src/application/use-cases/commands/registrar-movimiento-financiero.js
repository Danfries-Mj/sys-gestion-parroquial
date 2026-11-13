const { sinPermiso } = require('../../../domain/errors/sin-permiso');
const { puedeOperarFondo } = require('../../../domain/rules/alcance-financiero');
const { validarTipoMovimiento } = require('../../../domain/rules/movimientos');

class RegistrarMovimientoFinanciero {
    constructor(movimientoFinancieroRepository, fondoRepository, notificarTesoreroPorMovimiento) {
        this.movimientoFinancieroRepository = movimientoFinancieroRepository;
        this.fondoRepository = fondoRepository;
        this.notificarTesoreroPorMovimiento = notificarTesoreroPorMovimiento;
    }

    async execute(datos, usuarioActual) {
        const fondo = await this.fondoRepository.buscarPorId(Number(datos.idFondo));

        if (!puedeOperarFondo(usuarioActual, fondo)) {
            throw sinPermiso('No tiene permisos para registrar movimientos en este fondo');
        }

        validarTipoMovimiento(datos.tipo);

        const movimiento = await this.movimientoFinancieroRepository.crear({
            ...datos,
            registradoPor: usuarioActual.id_usuario
        }, usuarioActual.id_usuario);

        if (usuarioActual.rol === 'Sacerdote') {
            await this.notificarTesoreroPorMovimiento.execute(movimiento, fondo, 'registró');
        }

        return movimiento;
    }
}

module.exports = RegistrarMovimientoFinanciero;

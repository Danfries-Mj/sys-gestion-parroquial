const UsuarioSpecification = require('../../../domain/specifications/usuario-specification');

/**
 * Cuando el Sacerdote registra o modifica un movimiento, se avisa solo al Tesorero
 * del alcance del fondo: el de esa capilla o, si el fondo es parroquial, el general.
 */
class NotificarTesoreroPorMovimiento {
    constructor(usuarioRepository, crearNotificaciones) {
        this.usuarioRepository = usuarioRepository;
        this.crearNotificaciones = crearNotificaciones;
    }

    async execute(movimiento, fondo, accion) {
        const tesoreros = await this.usuarioRepository.buscar(new UsuarioSpecification({ rol: 'Tesorero', activo: true }));
        // El alcance se resuelve en memoria: un fondo parroquial tiene capilla nula.
        const idCapillaFondo = fondo?.idCapilla ?? null;
        const delAlcance = tesoreros.filter((t) => (t.idCapilla ?? null) === idCapillaFondo);

        const nombreFondo = fondo?.nombre ?? 'un fondo';
        const mensaje = `El sacerdote ${accion} el movimiento "${movimiento.categoria ?? movimiento.tipo}" de ${nombreFondo} por $${Number(movimiento.monto).toFixed(2)}.`;

        await this.crearNotificaciones(
            delAlcance.map((t) => t.idUsuario), `Movimiento financiero ${accion} por el sacerdote`, mensaje
        );
    }
}

module.exports = NotificarTesoreroPorMovimiento;

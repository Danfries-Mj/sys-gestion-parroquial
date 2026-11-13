const { sinPermiso } = require('../../../domain/errors/sin-permiso');
const { puedeGestionarDonacion } = require('../../../domain/rules/alcance-donaciones');

const AVISOS = Object.freeze({
    Aprobado: {
        titulo: 'Donación aprobada',
        mensaje: (monto) => `Tu donación de $${monto} fue aprobada. ¡Gracias por tu aporte!`
    },
    Rechazado: {
        titulo: 'Donación rechazada',
        mensaje: (monto) => `Tu donación de $${monto} fue rechazada. Si crees que es un error, acércate a la parroquia.`
    }
});

/**
 * Aprobar o rechazar una donación (un mismo caso de uso parametrizado por la
 * decisión, como RevisarInscripcionCatequesis). Al aprobar, el trigger de la base
 * registra el ingreso en el fondo.
 */
class RevisarDonacion {
    constructor(donacionRepository, crearNotificacion, estado) {
        this.donacionRepository = donacionRepository;
        this.crearNotificacion = crearNotificacion;
        this.estado = estado;
    }

    async execute(id, usuarioActual) {
        const actual = await this.donacionRepository.buscarPorId(id);
        if (!actual) return null;

        if (!puedeGestionarDonacion(usuarioActual, actual)) {
            throw sinPermiso('No tiene permisos para gestionar esta donación');
        }

        const donacion = await this.donacionRepository.cambiarEstado(id, this.estado, usuarioActual.id_usuario);

        const aviso = AVISOS[this.estado];
        await this.crearNotificacion(donacion.idUsuario, aviso.titulo, aviso.mensaje(Number(donacion.monto).toFixed(2)));

        return donacion;
    }
}

module.exports = RevisarDonacion;

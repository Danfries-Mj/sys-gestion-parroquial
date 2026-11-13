const DECISIONES = Object.freeze({
    Aprobada: Object.freeze({ titulo: 'Inscripción de catequesis aprobada', verbo: 'aprobada' }),
    Rechazada: Object.freeze({ titulo: 'Inscripción de catequesis rechazada', verbo: 'rechazada' })
});

/**
 * Aprobar o rechazar una solicitud de inscripción y avisar al laico. Al aprobar,
 * el trigger de la base crea el inscrito y registra el pago.
 */
class RevisarInscripcionCatequesis {
    constructor(inscripcionCatequesisRepository, crearNotificacion, estado) {
        this.inscripcionCatequesisRepository = inscripcionCatequesisRepository;
        this.crearNotificacion = crearNotificacion;
        this.estado = estado;
    }

    async execute(id, idRevisor) {
        const inscripcion = await this.inscripcionCatequesisRepository.cambiarEstado(id, this.estado, idRevisor);

        if (!inscripcion) {
            return null;
        }

        const decision = DECISIONES[this.estado];
        await this.crearNotificacion(
            inscripcion.idLaico,
            decision.titulo,
            `Tu inscripción a ${inscripcion.nivel} fue ${decision.verbo} por el catequista.`
        );

        return inscripcion;
    }
}

module.exports = RevisarInscripcionCatequesis;

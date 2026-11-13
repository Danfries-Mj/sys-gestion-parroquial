class RechazarSolicitudSacramento {
    constructor(solicitudSacramentoRepository, crearNotificacion) {
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
        this.crearNotificacion = crearNotificacion;
    }

    async execute(id) {
        const solicitud = await this.solicitudSacramentoRepository.rechazar(id);
        if (!solicitud) {
            return null;
        }

        await this.crearNotificacion(
            solicitud.idUsuario,
            `Solicitud de ${solicitud.sacramento} rechazada`,
            `Tu solicitud de ${solicitud.sacramento} fue rechazada.`
        );

        return solicitud;
    }
}

module.exports = RechazarSolicitudSacramento;

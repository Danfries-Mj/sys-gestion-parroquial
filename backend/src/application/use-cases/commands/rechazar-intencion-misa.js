class RechazarIntencionMisa {
    constructor(intencionMisaRepository, crearNotificacion) {
        this.intencionMisaRepository = intencionMisaRepository;
        this.crearNotificacion = crearNotificacion;
    }

    async execute(id) {
        const intencion = await this.intencionMisaRepository.rechazar(id);

        if (!intencion) {
            return null;
        }

        await this.crearNotificacion(
            intencion.idUsuario,
            'Intención de misa rechazada',
            `Tu intención de misa "${intencion.nombreMencionar}" (${intencion.tipo}) fue rechazada por el sacerdote.`
        );

        return intencion;
    }
}

module.exports = RechazarIntencionMisa;

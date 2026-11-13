// El campo "fecha" de eucaristías es un DATE de Postgres, que pg devuelve como
// Date a medianoche UTC; se formatea con timeZone 'UTC' para no correr el día
// hacia atrás en zonas horarias negativas (p. ej. Ecuador, GMT-5).
const formatearFechaEucaristia = (fecha) => {
    const formateada = new Intl.DateTimeFormat('es-EC', {
        weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC'
    }).format(new Date(fecha));
    return formateada.charAt(0).toUpperCase() + formateada.slice(1);
};

class AsignarIntencionMisa {
    constructor(intencionMisaRepository, eucaristiaRepository, crearNotificacion) {
        this.intencionMisaRepository = intencionMisaRepository;
        this.eucaristiaRepository = eucaristiaRepository;
        this.crearNotificacion = crearNotificacion;
    }

    async execute(id, idEucaristia) {
        const intencionAnterior = await this.intencionMisaRepository.buscarPorId(id);
        const esEdicion = Boolean(intencionAnterior?.tieneMisaAsignada());

        const intencion = await this.intencionMisaRepository.asignar(id, idEucaristia);

        if (!intencion) {
            return null;
        }

        const eucaristia = await this.eucaristiaRepository.buscarPorId(idEucaristia);
        const detalleEucaristia = eucaristia ?
            ` Se celebrará el ${formatearFechaEucaristia(eucaristia.fecha)} en ${eucaristia.capillaNombre ?? 'la parroquia'}.` :
            '';

        await this.crearNotificacion(
            intencion.idUsuario,
            esEdicion ? 'Intención de misa reasignada' : 'Intención de misa asignada',
            esEdicion ?
            `El sacerdote cambió la misa asignada a tu intención "${intencion.nombreMencionar}" (${intencion.tipo}).${detalleEucaristia}` :
            `Tu intención de misa "${intencion.nombreMencionar}" (${intencion.tipo}) fue asignada por el sacerdote.${detalleEucaristia}`
        );

        return intencion;
    }
}

module.exports = AsignarIntencionMisa;

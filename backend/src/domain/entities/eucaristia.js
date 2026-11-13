const DIAS_SEMANA = Object.freeze(['Domingo', 'Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado']);

class Eucaristia {
    constructor({
        idEucaristia,
        idCapilla,
        diaSemana,
        fecha,
        horaInicio,
        horaFin,
        idSacerdote,
        estado,
        idSolicitud,
        idEvento,
        capillaNombre,
        sacerdoteNombres,
        sacerdoteApellidos
    }) {
        if (!Number.isInteger(idEucaristia) || idEucaristia <= 0) {
            throw new Error('ID de eucaristía inválido');
        }

        this.idEucaristia = idEucaristia;
        this.idCapilla = idCapilla;
        this.diaSemana = diaSemana;
        this.fecha = fecha;
        this.horaInicio = horaInicio;
        this.horaFin = horaFin;
        this.idSacerdote = idSacerdote;
        this.estado = estado;
        this.idSolicitud = idSolicitud;
        this.idEvento = idEvento;
        this.capillaNombre = capillaNombre;
        this.sacerdoteNombres = sacerdoteNombres;
        this.sacerdoteApellidos = sacerdoteApellidos;
        Object.freeze(this);
    }

    /** Día de la semana (sin tildes, como se guarda en la base) de una fecha. */
    static diaSemanaDeFecha(fecha) {
        const date = typeof fecha === 'string' ? new Date(fecha + 'T00:00:00') : new Date(fecha);
        return DIAS_SEMANA[date.getDay()];
    }
}

module.exports = Eucaristia;

class CierreMes {
    constructor({
        idCierre,
        mes,
        anio,
        totalIngresos,
        totalEgresos,
        estado,
        fechaGeneracion,
        generadoPor,
        idCapilla,
        capillaNombre
    }) {
        if (!Number.isInteger(idCierre) || idCierre <= 0) {
            throw new Error('ID de cierre mensual inválido');
        }

        this.idCierre = idCierre;
        this.mes = mes;
        this.anio = anio;
        this.totalIngresos = totalIngresos;
        this.totalEgresos = totalEgresos;
        this.estado = estado;
        this.fechaGeneracion = fechaGeneracion;
        this.generadoPor = generadoPor;
        this.idCapilla = idCapilla;
        this.capillaNombre = capillaNombre;
        Object.freeze(this);
    }
}

module.exports = CierreMes;

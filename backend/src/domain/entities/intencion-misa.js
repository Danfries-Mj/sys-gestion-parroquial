const ErrorNegocio = require('../errors/error-negocio');

const TIPOS_VALIDOS = Object.freeze(['Por Difunto', 'Por matrimonio', 'Por nacimiento']);

class IntencionMisa {
    constructor({
        idIntencion,
        idUsuario,
        nombreMencionar,
        tipo,
        fechaDeseada,
        idEucaristia,
        estado,
        solicitanteNombres,
        solicitanteApellidos,
        idCapilla
    }) {
        if (!Number.isInteger(idIntencion) || idIntencion <= 0) {
            throw new Error('ID de intención de misa inválido');
        }

        this.idIntencion = idIntencion;
        this.idUsuario = idUsuario;
        this.nombreMencionar = nombreMencionar;
        this.tipo = tipo;
        this.fechaDeseada = fechaDeseada;
        this.idEucaristia = idEucaristia;
        this.estado = estado;
        this.solicitanteNombres = solicitanteNombres;
        this.solicitanteApellidos = solicitanteApellidos;
        this.idCapilla = idCapilla;
        Object.freeze(this);
    }

    static validarTipo(tipo) {
        if (!TIPOS_VALIDOS.includes(tipo)) {
            throw new ErrorNegocio(`Tipo inválido. Tipos permitidos: ${TIPOS_VALIDOS.join(', ')}`);
        }
    }

    /** true si la intención ya tenía una misa asignada (la asignación es una reasignación). */
    tieneMisaAsignada() {
        return Boolean(this.idEucaristia);
    }
}

module.exports = IntencionMisa;

const ErrorNegocio = require('../errors/error-negocio');

class Persona {
    constructor({ idPersona, cedula, nombres, apellidos, telefono }) {
        if (!Number.isInteger(idPersona) || idPersona <= 0) {
            throw new Error('ID de persona inválido');
        }

        this.idPersona = idPersona;
        this.cedula = cedula;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.telefono = telefono;
        Object.freeze(this);
    }

    /** Reglas para registrar una persona nueva (mismos mensajes que el sistema original). */
    static validarNueva({ cedula, nombres, apellidos }) {
        if (!cedula || !/^\d{10}$/.test(cedula)) {
            throw new ErrorNegocio('La cédula debe tener exactamente 10 dígitos.');
        }
        if (!nombres || !apellidos) {
            throw new ErrorNegocio('Los campos nombres y apellidos son obligatorios.');
        }
    }
}

module.exports = Persona;

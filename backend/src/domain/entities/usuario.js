const ErrorNegocio = require('../errors/error-negocio');

const ROLES_VALIDOS = Object.freeze(['Laico', 'Catequista', 'Coordinador', 'Tesorero', 'Sacerdote']);

class Usuario {
    constructor({
        idUsuario,
        idPersona,
        correo,
        rol,
        idCapilla,
        activo,
        fechaRegistro,
        cedula,
        nombres,
        apellidos,
        telefono,
        capillaNombre
    }) {
        if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
            throw new Error('ID de usuario inválido');
        }
        Usuario.validarRol(rol);

        this.idUsuario = idUsuario;
        this.idPersona = idPersona;
        this.correo = correo;
        this.rol = rol;
        this.idCapilla = idCapilla;
        this.activo = activo;
        this.fechaRegistro = fechaRegistro;
        this.cedula = cedula;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.telefono = telefono;
        this.capillaNombre = capillaNombre;
        Object.freeze(this);
    }

    static validarRol(rol) {
        if (!ROLES_VALIDOS.includes(rol)) {
            throw new ErrorNegocio(`Rol inválido. Roles permitidos: ${ROLES_VALIDOS.join(', ')}`);
        }
    }

    esSacerdote() {
        return this.rol === 'Sacerdote';
    }
}

module.exports = { Usuario, ROLES_VALIDOS };

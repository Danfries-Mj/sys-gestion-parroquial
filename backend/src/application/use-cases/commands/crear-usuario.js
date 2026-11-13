const ErrorNegocio = require('../../../domain/errors/error-negocio');
const { Usuario } = require('../../../domain/entities/usuario');
const validarFortalezaContrasena = require('../../../domain/rules/fortaleza-contrasena');
const { validarUnicoSacerdote } = require('./validar-unico-sacerdote');

class CrearUsuario {
    constructor(usuarioRepository, personaRepository, hasher, notificarNuevoMiembro) {
        this.usuarioRepository = usuarioRepository;
        this.personaRepository = personaRepository;
        this.hasher = hasher;
        this.notificarNuevoMiembro = notificarNuevoMiembro;
    }

    async execute(datos, idUsuarioCreador) {
        Usuario.validarRol(datos.rol);

        await validarUnicoSacerdote(this.usuarioRepository, datos.rol, null);

        const correoExistente = await this.usuarioRepository.buscarPorCorreo(datos.correo);

        if (correoExistente) {
            throw new ErrorNegocio('Ya existe un usuario registrado con ese correo');
        }

        validarFortalezaContrasena(datos.contrasena);
        const contrasenaHash = await this.hasher.hashear(datos.contrasena);

        // Igual que en el auto-registro: la cédula puede ya tener una persona sin cuenta
        // (inscripción de tercero, bautizando de una solicitud, etc.); se vincula en vez de
        // intentar duplicarla (persona.cedula es UNIQUE).
        const personaExistente = await this.personaRepository.buscarPorCedula(datos.cedula);

        const usuario = await this.usuarioRepository.crearConPersona({
            cedula: datos.cedula,
            nombres: datos.nombres,
            apellidos: datos.apellidos,
            telefono: datos.telefono,
            correo: datos.correo,
            idPersonaExistente: personaExistente?.idPersona ?? null,
            contrasenaHash,
            rol: datos.rol,
            idCapilla: datos.idCapilla || null
        }, idUsuarioCreador);

        await this.notificarNuevoMiembro(datos.idCapilla || null, `${datos.nombres} ${datos.apellidos}`);

        return usuario;
    }
}

module.exports = CrearUsuario;

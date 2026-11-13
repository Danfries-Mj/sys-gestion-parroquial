const ErrorDuplicado = require('../../../domain/errors/error-duplicado');
const validarFortalezaContrasena = require('../../../domain/rules/fortaleza-contrasena');

class RegistrarLaico {
    constructor(usuarioRepository, personaRepository, hasher, notificarNuevoMiembro, notificarSacerdote) {
        this.usuarioRepository = usuarioRepository;
        this.personaRepository = personaRepository;
        this.hasher = hasher;
        this.notificarNuevoMiembro = notificarNuevoMiembro;
        this.notificarSacerdote = notificarSacerdote;
    }

    async execute(datos) {
        const correoExistente = await this.usuarioRepository.buscarPorCorreo(datos.correo);

        if (correoExistente) {
            throw new ErrorDuplicado('Ya existe un usuario registrado con ese correo');
        }

        const cedulaExistente = await this.usuarioRepository.buscarPorCedula(datos.cedula);

        if (cedulaExistente) {
            throw new ErrorDuplicado('Ya existe una cuenta registrada con esta cédula');
        }

        // La cédula puede ya tener una persona registrada sin cuenta (inscripción de
        // tercero, bautizando de una solicitud, etc.). En ese caso el usuario nuevo se
        // vincula a esa persona en vez de crear una duplicada.
        const personaExistente = await this.personaRepository.buscarPorCedula(datos.cedula);

        validarFortalezaContrasena(datos.contrasena);

        const contrasenaHash = await this.hasher.hashear(datos.contrasena);

        const usuario = await this.usuarioRepository.crearConPersona({
            cedula: datos.cedula,
            nombres: datos.nombres,
            apellidos: datos.apellidos,
            telefono: datos.telefono,
            correo: datos.correo,
            idPersonaExistente: personaExistente?.idPersona ?? null,
            contrasenaHash,
            rol: 'Laico',
            idCapilla: datos.idCapilla || null
        }, null);

        await this.notificarNuevoMiembro(datos.idCapilla || null, `${datos.nombres} ${datos.apellidos}`);
        await this.notificarSacerdote('Nuevo usuario registrado', `${datos.nombres} ${datos.apellidos} (Laico) se registró en el sistema.`);

        return usuario;
    }
}

module.exports = RegistrarLaico;

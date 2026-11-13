const { Usuario } = require('../../domain/entities/usuario');

class FakeUsuarioRepository {
    constructor(items = [], credenciales = {}) {
        this.items = items;
        this.credenciales = credenciales;
    }

    async buscarPorCedula(cedula) {
        return this.items.find((usuario) => usuario.cedula === cedula) || null;
    }

    async buscarCredencialesPorCorreo(correo) {
        const usuario = this.items.find((u) => u.correo === correo);
        return usuario ? { usuario, contrasenaHash: this.credenciales[correo] } : null;
    }

    async buscar(specification) {
        return this.items.filter((usuario) =>
            (!specification.rol || usuario.rol === specification.rol) &&
            (!specification.idCapilla || usuario.idCapilla === specification.idCapilla) &&
            (specification.activo === undefined || usuario.activo === specification.activo)
        );
    }

    async buscarPorCorreo(correo) {
        return this.items.find((usuario) => usuario.correo === correo) || null;
    }

    async crearConPersona(datos) {
        const usuario = new Usuario({
            idUsuario: this.items.length + 1,
            idPersona: datos.idPersonaExistente ?? this.items.length + 1,
            correo: datos.correo,
            rol: datos.rol,
            idCapilla: datos.idCapilla,
            activo: true,
            cedula: datos.cedula,
            nombres: datos.nombres,
            apellidos: datos.apellidos,
            telefono: datos.telefono
        });
        this.items.push(usuario);
        return usuario;
    }
}

module.exports = FakeUsuarioRepository;

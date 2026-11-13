const { sinPermiso } = require('../../../domain/errors/sin-permiso');
const { puedeEditarDatosFondo } = require('../../../domain/rules/alcance-financiero');

class ActualizarFondo {
    constructor(fondoRepository) {
        this.fondoRepository = fondoRepository;
    }

    async execute(id, datos, usuarioActual) {
        const actual = await this.fondoRepository.buscarPorId(id);
        if (!actual) return null;

        if (!puedeEditarDatosFondo(usuarioActual)) {
            throw sinPermiso('No tiene permisos para editar este fondo');
        }

        // El Tesorero no puede mover un fondo a otra capilla.
        const idCapilla = usuarioActual.rol === 'Tesorero' ? actual.idCapilla : datos.idCapilla;

        return this.fondoRepository.actualizar(id, {
            nombre: datos.nombre,
            descripcion: datos.descripcion,
            idCapilla: idCapilla || null
        });
    }
}

module.exports = ActualizarFondo;

const { sinPermiso } = require('../../../domain/errors/sin-permiso');

class ObtenerActaPorId {
    constructor(actaRepository) {
        this.actaRepository = actaRepository;
    }

    async execute(id, usuarioActual) {
        const acta = await this.actaRepository.buscarPorId(id);
        if (!acta) return null;

        // El Coordinador no puede leer el detalle de un acta de otra capilla.
        if (usuarioActual.rol === 'Coordinador' && acta.idCapilla !== null && acta.idCapilla !== usuarioActual.id_capilla) {
            throw sinPermiso('No tiene permisos para ver esta acta');
        }

        return acta;
    }
}

module.exports = ObtenerActaPorId;

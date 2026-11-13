const ComunicadoSpecification = require('../../../domain/specifications/comunicado-specification');

class ListarComunicados {
    constructor(comunicadoRepository) {
        this.comunicadoRepository = comunicadoRepository;
    }

    execute(filtros, usuarioActual) {
        // El Coordinador solo ve los comunicados de su capilla.
        const idCapilla = usuarioActual.rol === 'Coordinador' ? usuarioActual.id_capilla : filtros.idCapilla;

        return this.comunicadoRepository.buscar(new ComunicadoSpecification({ idCapilla, estado: filtros.estado }));
    }
}

module.exports = ListarComunicados;

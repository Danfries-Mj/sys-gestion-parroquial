const InscripcionCatequesisSpecification = require('../../../domain/specifications/inscripcion-catequesis-specification');

class ListarInscripcionesCatequesis {
    constructor(inscripcionCatequesisRepository) {
        this.inscripcionCatequesisRepository = inscripcionCatequesisRepository;
    }

    /** El Laico ve sus solicitudes; Catequista y Coordinador, las de su capilla. */
    execute(filtros, usuarioActual) {
        const specification = new InscripcionCatequesisSpecification({ ...filtros });

        if (usuarioActual.rol === 'Laico') {
            specification.idLaico = usuarioActual.id_usuario;
        } else if (['Catequista', 'Coordinador'].includes(usuarioActual.rol)) {
            specification.idCapilla = usuarioActual.id_capilla;
        }

        return this.inscripcionCatequesisRepository.buscar(specification);
    }
}

module.exports = ListarInscripcionesCatequesis;

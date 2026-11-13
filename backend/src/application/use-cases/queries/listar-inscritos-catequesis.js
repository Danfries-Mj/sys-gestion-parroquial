const InscritoCatequesisSpecification = require('../../../domain/specifications/inscrito-catequesis-specification');

class ListarInscritosCatequesis {
    constructor(inscritoCatequesisRepository) {
        this.inscritoCatequesisRepository = inscritoCatequesisRepository;
    }

    /**
     * Catequista y Coordinador ven su capilla; el Tesorero de una capilla, la suya
     * (el tesorero general, sin capilla, ve todas); el resto puede filtrar por capilla.
     */
    execute(filtros, usuarioActual) {
        let idCapilla;

        if (['Catequista', 'Coordinador'].includes(usuarioActual.rol)) {
            idCapilla = usuarioActual.id_capilla;
        } else if (usuarioActual.rol === 'Tesorero' && usuarioActual.id_capilla) {
            idCapilla = usuarioActual.id_capilla;
        } else if (filtros.idCapilla) {
            idCapilla = filtros.idCapilla;
        }

        return this.inscritoCatequesisRepository.buscar(new InscritoCatequesisSpecification({
            idCapilla,
            nivel: filtros.nivel,
            estado: filtros.estado,
            nombre: filtros.nombre
        }));
    }
}

module.exports = ListarInscritosCatequesis;

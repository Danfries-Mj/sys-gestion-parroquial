const CierreMesSpecification = require('../../../domain/specifications/cierre-mes-specification');

class ListarCierresMes {
    constructor(cierreMesRepository) {
        this.cierreMesRepository = cierreMesRepository;
    }

    execute(usuarioActual) {
        // El Tesorero ve los cierres parroquiales y los de su capilla.
        const specification = usuarioActual.rol === 'Tesorero' ?
            new CierreMesSpecification({ aplicarAlcance: true, idCapillaAlcance: usuarioActual.id_capilla ?? null }) :
            new CierreMesSpecification();

        return this.cierreMesRepository.buscar(specification);
    }
}

module.exports = ListarCierresMes;

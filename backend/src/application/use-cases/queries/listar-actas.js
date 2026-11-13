const ActaSpecification = require('../../../domain/specifications/acta-specification');

class ListarActas {
    constructor(actaRepository) {
        this.actaRepository = actaRepository;
    }

    execute(filtros, usuarioActual) {
        // El Coordinador solo lee las actas parroquiales y las de su capilla, aunque
        // pida otra capilla en la consulta.
        const specification = usuarioActual.rol === 'Coordinador' ?
            new ActaSpecification({ idCapillaAlcance: usuarioActual.id_capilla, tipo: filtros.tipo }) :
            new ActaSpecification({ idCapilla: filtros.idCapilla, tipo: filtros.tipo });

        return this.actaRepository.buscar(specification);
    }
}

module.exports = ListarActas;

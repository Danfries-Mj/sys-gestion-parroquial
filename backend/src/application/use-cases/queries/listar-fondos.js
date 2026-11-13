const FondoSpecification = require('../../../domain/specifications/fondo-specification');
const { tieneAlcancePorCapilla } = require('../../../domain/rules/alcance-financiero');

class ListarFondos {
    constructor(fondoRepository) {
        this.fondoRepository = fondoRepository;
    }

    execute(usuarioActual) {
        // Tesorero y Coordinador ven los fondos parroquiales y los de su capilla.
        const specification = tieneAlcancePorCapilla(usuarioActual) ?
            new FondoSpecification({ aplicarAlcance: true, idCapillaAlcance: usuarioActual.id_capilla }) :
            new FondoSpecification();

        return this.fondoRepository.buscar(specification);
    }
}

module.exports = ListarFondos;

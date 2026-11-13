const IntencionMisaSpecification = require('../../../domain/specifications/intencion-misa-specification');

class ListarIntencionesMisa {
    constructor(intencionMisaRepository) {
        this.intencionMisaRepository = intencionMisaRepository;
    }

    /** Un Laico solo ve sus propias intenciones. */
    execute(filtros, usuarioActual) {
        const idUsuario = usuarioActual.rol === 'Laico' ? usuarioActual.id_usuario : undefined;

        return this.intencionMisaRepository.buscar(
            new IntencionMisaSpecification({ estado: filtros.estado, idUsuario })
        );
    }
}

module.exports = ListarIntencionesMisa;

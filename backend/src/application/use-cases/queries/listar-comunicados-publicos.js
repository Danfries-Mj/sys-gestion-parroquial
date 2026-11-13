const ComunicadoSpecification = require('../../../domain/specifications/comunicado-specification');

class ListarComunicadosPublicos {
    constructor(comunicadoRepository) {
        this.comunicadoRepository = comunicadoRepository;
    }

    /**
     * Con capilla: los enviados de esa capilla más los generales de la parroquia.
     * Sin capilla (alcance parroquial): los enviados de todas.
     */
    execute(idCapilla) {
        return this.comunicadoRepository.buscar(
            new ComunicadoSpecification({ idCapilla, estado: 'Enviado', incluirGenerales: true })
        );
    }
}

module.exports = ListarComunicadosPublicos;

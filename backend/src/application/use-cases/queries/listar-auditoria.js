const AuditoriaSpecification = require('../../../domain/specifications/auditoria-specification');

class ListarAuditoria {
    constructor(auditoriaRepository) {
        this.auditoriaRepository = auditoriaRepository;
    }

    execute(filtros) {
        return this.auditoriaRepository.buscar(new AuditoriaSpecification(filtros));
    }
}

module.exports = ListarAuditoria;

class ObtenerRegistroAuditoriaPorId {
    constructor(auditoriaRepository) {
        this.auditoriaRepository = auditoriaRepository;
    }

    execute(id) {
        return this.auditoriaRepository.buscarPorId(id);
    }
}

module.exports = ObtenerRegistroAuditoriaPorId;

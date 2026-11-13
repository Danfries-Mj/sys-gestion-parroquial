class ObtenerInscripcionCatequesisPorId {
    constructor(inscripcionCatequesisRepository) {
        this.inscripcionCatequesisRepository = inscripcionCatequesisRepository;
    }

    execute(id) {
        return this.inscripcionCatequesisRepository.buscarPorId(id);
    }
}

module.exports = ObtenerInscripcionCatequesisPorId;

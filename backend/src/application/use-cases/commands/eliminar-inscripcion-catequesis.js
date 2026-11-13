class EliminarInscripcionCatequesis {
    constructor(inscripcionCatequesisRepository) {
        this.inscripcionCatequesisRepository = inscripcionCatequesisRepository;
    }

    execute(id) {
        return this.inscripcionCatequesisRepository.eliminar(id);
    }
}

module.exports = EliminarInscripcionCatequesis;

class ObtenerInscritoCatequesisPorId {
    constructor(inscritoCatequesisRepository) {
        this.inscritoCatequesisRepository = inscritoCatequesisRepository;
    }

    execute(id) {
        return this.inscritoCatequesisRepository.buscarPorId(id);
    }
}

module.exports = ObtenerInscritoCatequesisPorId;

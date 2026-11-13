class ObtenerInscritoPendientePorCedula {
    constructor(inscritoCatequesisRepository) {
        this.inscritoCatequesisRepository = inscritoCatequesisRepository;
    }

    execute(cedula, nivel) {
        return this.inscritoCatequesisRepository.buscarPendientePorCedula(cedula, nivel);
    }
}

module.exports = ObtenerInscritoPendientePorCedula;

const { validarNoFinalizadoConCertificado } = require('./reglas-inscrito');

class EliminarInscritoCatequesis {
    constructor(inscritoCatequesisRepository, personaRepository, certificadoRepository) {
        this.inscritoCatequesisRepository = inscritoCatequesisRepository;
        this.personaRepository = personaRepository;
        this.certificadoRepository = certificadoRepository;
    }

    async execute(id) {
        const inscrito = await this.inscritoCatequesisRepository.buscarPorId(id);
        if (!inscrito) return null;

        await validarNoFinalizadoConCertificado(this.personaRepository, this.certificadoRepository, inscrito);

        return this.inscritoCatequesisRepository.eliminar(id);
    }
}

module.exports = EliminarInscritoCatequesis;

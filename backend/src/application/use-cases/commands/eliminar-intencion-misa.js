class EliminarIntencionMisa {
    constructor(intencionMisaRepository) {
        this.intencionMisaRepository = intencionMisaRepository;
    }

    execute(id) {
        return this.intencionMisaRepository.eliminar(id);
    }
}

module.exports = EliminarIntencionMisa;

class ObtenerComunicadoPorId {
    constructor(comunicadoRepository) {
        this.comunicadoRepository = comunicadoRepository;
    }

    execute(id) {
        return this.comunicadoRepository.buscarPorId(id);
    }
}

module.exports = ObtenerComunicadoPorId;

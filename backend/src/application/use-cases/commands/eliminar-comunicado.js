class EliminarComunicado {
    constructor(comunicadoRepository) {
        this.comunicadoRepository = comunicadoRepository;
    }

    execute(id) {
        return this.comunicadoRepository.eliminar(id);
    }
}

module.exports = EliminarComunicado;

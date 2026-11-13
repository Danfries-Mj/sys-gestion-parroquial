class RegistrarDonacion {
    constructor(donacionRepository) {
        this.donacionRepository = donacionRepository;
    }

    execute(datos, usuarioActual) {
        return this.donacionRepository.crear({ ...datos, idUsuario: usuarioActual.id_usuario });
    }
}

module.exports = RegistrarDonacion;

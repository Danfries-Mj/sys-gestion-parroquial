const DonacionSpecification = require('../../../domain/specifications/donacion-specification');

class ListarDonaciones {
    constructor(donacionRepository) {
        this.donacionRepository = donacionRepository;
    }

    execute(filtros, usuarioActual) {
        const datos = { estado: filtros.estado };

        // El Laico solo ve sus donaciones.
        if (usuarioActual.rol === 'Laico') {
            datos.idUsuario = usuarioActual.id_usuario;
        }

        // El Tesorero de capilla ve las de su capilla; el general, las de fondos parroquiales.
        if (usuarioActual.rol === 'Tesorero') {
            if ((usuarioActual.id_capilla ?? null) === null) {
                datos.soloParroquiales = true;
            } else {
                datos.idCapillaTesorero = usuarioActual.id_capilla;
            }
        }

        return this.donacionRepository.buscar(new DonacionSpecification(datos));
    }
}

module.exports = ListarDonaciones;

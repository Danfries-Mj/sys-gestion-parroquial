const IntencionMisa = require('../../../domain/entities/intencion-misa');

class RegistrarIntencionMisa {
    constructor(intencionMisaRepository) {
        this.intencionMisaRepository = intencionMisaRepository;
    }

    execute(datos, idUsuario) {
        IntencionMisa.validarTipo(datos.tipo);

        return this.intencionMisaRepository.crear({
            idUsuario,
            nombreMencionar: datos.nombreMencionar,
            tipo: datos.tipo,
            fechaDeseada: datos.fechaDeseada,
            idEucaristia: datos.idEucaristia || null
        });
    }
}

module.exports = RegistrarIntencionMisa;

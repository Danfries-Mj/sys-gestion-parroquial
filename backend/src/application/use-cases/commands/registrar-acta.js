const { validarAlcanceCoordinador, datosActa } = require('./reglas-acta');

class RegistrarActa {
    constructor(actaRepository) {
        this.actaRepository = actaRepository;
    }

    execute(datos, usuarioActual) {
        validarAlcanceCoordinador(usuarioActual, datos.tipo, datos.idCapilla);
        return this.actaRepository.crear({ ...datosActa(datos), creadoPor: usuarioActual.id_usuario });
    }
}

module.exports = RegistrarActa;

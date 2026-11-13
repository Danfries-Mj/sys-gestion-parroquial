const { validarAlcanceCoordinador, datosActa } = require('./reglas-acta');

class ActualizarActa {
    constructor(actaRepository) {
        this.actaRepository = actaRepository;
    }

    execute(id, datos, usuarioActual) {
        validarAlcanceCoordinador(usuarioActual, datos.tipo, datos.idCapilla);
        return this.actaRepository.actualizar(id, { ...datosActa(datos), estado: datos.estado || 'Borrador' });
    }
}

module.exports = ActualizarActa;

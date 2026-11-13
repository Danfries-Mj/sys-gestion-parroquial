const { sinPermiso } = require('../../../domain/errors/sin-permiso');

function validarAlcanceCoordinador(usuario, tipo, idCapilla) {
    if (usuario.rol === 'Coordinador' && (tipo !== 'Capilla' || Number(idCapilla) !== Number(usuario.id_capilla))) {
        throw sinPermiso('El coordinador solo puede gestionar actas de su propia capilla');
    }
}

/** Datos comunes del acta; un acta parroquial no tiene capilla. */
const datosActa = (datos) => ({
    titulo: datos.titulo,
    tipo: datos.tipo,
    idCapilla: datos.tipo === 'Parroquial' ? null : datos.idCapilla,
    lugar: datos.lugar,
    descripcion: datos.descripcion,
    asistentes: datos.asistentes,
    fecha: datos.fecha,
    proximaReunion: datos.proximaReunion
});

module.exports = { validarAlcanceCoordinador, datosActa };

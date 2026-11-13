const { sinPermiso } = require('../../../domain/errors/sin-permiso');
const ErrorDuplicado = require('../../../domain/errors/error-duplicado');
const Eucaristia = require('../../../domain/entities/eucaristia');

const MENSAJE_ALCANCE = 'El coordinador solo puede gestionar eventos de su propia capilla';

function validarAlcanceCoordinador(usuario, tipoAmbito, idCapilla) {
    if (usuario.rol === 'Coordinador') {
        if (tipoAmbito !== 'Capilla' || Number(idCapilla) !== Number(usuario.id_capilla)) {
            throw sinPermiso(MENSAJE_ALCANCE);
        }
    }
}

function validarEventoDeSuCapilla(usuario, evento) {
    if (usuario.rol === 'Coordinador' && Number(evento.idCapilla) !== Number(usuario.id_capilla)) {
        throw sinPermiso(MENSAJE_ALCANCE);
    }
}

async function validarEucaristiaDuplicada(eventoRepository, categoria, fecha, horaInicio, idExcluir = null) {
    if (categoria !== 'Eucaristia' || !fecha || !horaInicio) {
        return;
    }

    const duplicada = await eventoRepository.buscarEucaristiaDuplicada(fecha, horaInicio, idExcluir);
    if (duplicada) {
        throw new ErrorDuplicado('Ya hay una eucaristía asignada a esta hora');
    }
}

/** Datos del evento a guardar, con los mismos valores por defecto del sistema original. */
function datosEvento(datos) {
    return {
        nombre: datos.nombre,
        descripcion: datos.descripcion,
        tipoAmbito: datos.tipoAmbito,
        categoria: datos.categoria || 'Evento',
        idCapilla: datos.tipoAmbito === 'Parroquial' ? null : datos.idCapilla,
        fecha: datos.fecha,
        horaInicio: datos.horaInicio,
        horaFin: datos.horaFin,
        lugar: datos.lugar,
        capacidad: datos.capacidad,
        estado: datos.estado || 'Proximo'
    };
}

/**
 * Un evento de categoría "Eucaristia" mantiene una eucaristía vinculada con su
 * misma capilla, fecha y horario; si deja de serlo, la eucaristía vinculada se
 * elimina. La eucaristía se bloquea (FOR UPDATE) antes de modificarla.
 */
async function sincronizarEucaristiaDeEvento(eucaristiaRepository, evento, idUsuario) {
    const vinculada = await eucaristiaRepository.buscarPorIdEventoParaActualizar(evento.idEvento);

    if (evento.categoria !== 'Eucaristia') {
        if (vinculada) {
            await eucaristiaRepository.eliminar(vinculada.idEucaristia);
        }
        return;
    }

    const datosEucaristia = {
        idCapilla: evento.idCapilla,
        diaSemana: Eucaristia.diaSemanaDeFecha(evento.fecha),
        fecha: evento.fecha,
        horaInicio: evento.horaInicio,
        horaFin: evento.horaFin,
        idSacerdote: idUsuario,
        estado: 'Programada',
        idEvento: evento.idEvento
    };

    if (vinculada) {
        await eucaristiaRepository.actualizar(vinculada.idEucaristia, datosEucaristia);
    } else {
        await eucaristiaRepository.crear(datosEucaristia);
    }
}

module.exports = {
    validarAlcanceCoordinador,
    validarEventoDeSuCapilla,
    validarEucaristiaDuplicada,
    datosEvento,
    sincronizarEucaristiaDeEvento
};

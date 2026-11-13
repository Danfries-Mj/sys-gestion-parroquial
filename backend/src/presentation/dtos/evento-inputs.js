const validarEsquema = require('../validation/validar-esquema');
const { esAnteriorAHoy } = require('../validation/fechas');

const ESTADOS_EVENTO = Object.freeze(['Proximo', 'Realizado']);
const CAMPOS = ['nombre', 'tipo_ambito', 'categoria', 'id_capilla', 'fecha', 'hora_inicio', 'hora_fin', 'lugar', 'capacidad', 'descripcion', 'estado'];
const OBLIGATORIOS = ['nombre', 'tipo_ambito', 'fecha'];
const MENSAJE_OBLIGATORIOS = 'Los campos nombre, tipo_ambito y fecha son obligatorios';

const reglaHoras = {
    campo: 'hora_inicio',
    valida: (d) => !(d.hora_inicio && d.hora_fin && d.hora_inicio >= d.hora_fin),
    mensaje: 'La hora de inicio debe ser anterior a la hora de fin'
};

// Un evento marcado como "Realizado" puede tener fecha pasada; los demás no.
const reglaFecha = (estadoDe) => ({
    campo: 'fecha',
    valida: (d) => !(estadoDe(d) !== 'Realizado' && esAnteriorAHoy(d.fecha)),
    mensaje: 'La fecha del evento no puede ser anterior a la fecha actual'
});

const esquemaCrear = Object.freeze({
    campos: CAMPOS,
    obligatorios: OBLIGATORIOS,
    mensajeObligatorios: MENSAJE_OBLIGATORIOS,
    reglas: [{
        campo: 'estado',
        valida: (d) => ESTADOS_EVENTO.includes(d.estado || 'Proximo'),
        mensaje: 'El estado del evento debe ser Proximo o Realizado'
    }, reglaFecha((d) => d.estado || 'Proximo'), reglaHoras]
});

// Al editar, el sistema original no validaba el estado y comparaba la fecha con el estado recibido.
const esquemaEditar = Object.freeze({
    campos: CAMPOS,
    obligatorios: OBLIGATORIOS,
    mensajeObligatorios: MENSAJE_OBLIGATORIOS,
    reglas: [reglaFecha((d) => d.estado), reglaHoras]
});

function aDatos(datos) {
    return Object.freeze({
        nombre: datos.nombre,
        tipoAmbito: datos.tipo_ambito,
        categoria: datos.categoria,
        idCapilla: datos.id_capilla,
        fecha: datos.fecha,
        horaInicio: datos.hora_inicio,
        horaFin: datos.hora_fin,
        lugar: datos.lugar,
        capacidad: datos.capacidad,
        descripcion: datos.descripcion,
        estado: datos.estado
    });
}

function toCrearEventoInput(body) {
    const datos = validarEsquema(body, esquemaCrear);
    return aDatos({ ...datos, estado: datos.estado || 'Proximo' });
}

function toEditarEventoInput(body) {
    return aDatos(validarEsquema(body, esquemaEditar));
}

module.exports = { toCrearEventoInput, toEditarEventoInput };

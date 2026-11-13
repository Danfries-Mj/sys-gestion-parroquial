const validarEsquema = require('../validation/validar-esquema');
const { esAnteriorAHoy } = require('../validation/fechas');

const esquemaComunicado = Object.freeze({
    campos: ['titulo', 'mensaje', 'id_capilla', 'estado'],
    obligatorios: ['titulo', 'mensaje'],
    mensajeObligatorios: 'Los campos titulo y mensaje son obligatorios'
});

const DIA_MS = 1000 * 60 * 60 * 24;
const fechaLocal = (fecha) => new Date(fecha + 'T00:00:00');

// La próxima reunión no puede ser anterior al acta ni alejarse más de 40 días.
const reglasProximaReunion = [{
    campo: 'proxima_reunion',
    valida: (d) => !d.proxima_reunion || fechaLocal(d.proxima_reunion) >= fechaLocal(d.fecha),
    mensaje: 'La próxima reunión no puede ser anterior a la fecha del acta'
}, {
    campo: 'proxima_reunion',
    valida: (d) => !d.proxima_reunion || (fechaLocal(d.proxima_reunion) - fechaLocal(d.fecha)) / DIA_MS <= 40,
    mensaje: 'La próxima reunión no puede alejarse más de 40 días de la fecha del acta'
}];

const CAMPOS_ACTA = ['titulo', 'tipo', 'id_capilla', 'lugar', 'descripcion', 'asistentes', 'fecha', 'proxima_reunion'];
const OBLIGATORIOS_ACTA = Object.freeze({
    obligatorios: ['titulo', 'tipo', 'fecha'],
    mensajeObligatorios: 'Los campos titulo, tipo y fecha son obligatorios'
});

const esquemaRegistrarActa = Object.freeze({
    campos: CAMPOS_ACTA,
    ...OBLIGATORIOS_ACTA,
    reglas: [{
        campo: 'fecha',
        valida: (d) => !esAnteriorAHoy(d.fecha),
        mensaje: 'La fecha del acta no puede ser anterior a la fecha actual'
    }, ...reglasProximaReunion]
});

// Al editar no se exige que la fecha sea futura: el acta puede ser de una reunión pasada.
const esquemaEditarActa = Object.freeze({
    campos: [...CAMPOS_ACTA, 'estado'],
    ...OBLIGATORIOS_ACTA,
    reglas: reglasProximaReunion
});

function toComunicadoInput(body) {
    const datos = validarEsquema(body, esquemaComunicado);
    return Object.freeze({
        titulo: datos.titulo,
        mensaje: datos.mensaje,
        idCapilla: datos.id_capilla,
        estado: datos.estado
    });
}

const toActa = (datos) => Object.freeze({
    titulo: datos.titulo,
    tipo: datos.tipo,
    idCapilla: datos.id_capilla,
    lugar: datos.lugar,
    descripcion: datos.descripcion,
    asistentes: datos.asistentes,
    fecha: datos.fecha,
    proximaReunion: datos.proxima_reunion,
    estado: datos.estado
});

function toRegistrarActaInput(body) {
    return toActa(validarEsquema(body, esquemaRegistrarActa));
}

function toEditarActaInput(body) {
    return toActa(validarEsquema(body, esquemaEditarActa));
}

module.exports = { toComunicadoInput, toRegistrarActaInput, toEditarActaInput };

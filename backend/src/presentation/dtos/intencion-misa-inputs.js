const validarEsquema = require('../validation/validar-esquema');
const { esAnteriorAHoy } = require('../validation/fechas');

const esquemaRegistrar = Object.freeze({
    campos: ['nombre_mencionar', 'tipo', 'fecha_deseada', 'id_eucaristia'],
    obligatorios: ['nombre_mencionar', 'tipo', 'fecha_deseada'],
    mensajeObligatorios: 'Los campos nombre_mencionar, tipo y fecha_deseada son obligatorios',
    reglas: [{
        campo: 'fecha_deseada',
        valida: (d) => !esAnteriorAHoy(d.fecha_deseada),
        mensaje: 'La fecha deseada no puede ser anterior a la fecha actual'
    }]
});

const esquemaAsignar = Object.freeze({
    campos: ['id_eucaristia'],
    obligatorios: ['id_eucaristia'],
    mensajeObligatorios: 'El campo id_eucaristia es obligatorio'
});

function toRegistrarIntencionInput(body) {
    const datos = validarEsquema(body, esquemaRegistrar);

    return Object.freeze({
        nombreMencionar: datos.nombre_mencionar,
        tipo: datos.tipo,
        fechaDeseada: datos.fecha_deseada,
        idEucaristia: datos.id_eucaristia
    });
}

function toAsignarIntencionInput(body) {
    return Object.freeze({ idEucaristia: validarEsquema(body, esquemaAsignar).id_eucaristia });
}

module.exports = { toRegistrarIntencionInput, toAsignarIntencionInput };

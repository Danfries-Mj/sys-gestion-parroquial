const validarEsquema = require('../validation/validar-esquema');
const { cedulaValida } = require('../../utils/validators');
const { esAnteriorAHoy } = require('../validation/fechas');
const { ROLES_BENEFICIARIO, esRolBeneficiarioValido } = require('../../domain/rules/beneficiarios');

const MENSAJE_ROL_BENEFICIARIO = `Rol de beneficiario inválido. Roles permitidos: ${ROLES_BENEFICIARIO.join(', ')}`;

const esquemaVerificarDuplicada = Object.freeze({
    campos: ['cedula', 'sacramento'],
    obligatorios: [],
    mensajeObligatorios: '',
    reglas: [{
        campo: 'cedula',
        valida: (d) => Boolean(d.cedula) && cedulaValida(d.cedula),
        mensaje: 'El parámetro cedula no es válido'
    }, {
        campo: 'sacramento',
        valida: (d) => Boolean(d.sacramento),
        mensaje: 'El parámetro sacramento es obligatorio'
    }]
});

const esquemaSolicitud = Object.freeze({
    campos: ['sacramento', 'modalidad', 'id_capilla', 'id_documento', 'beneficiarios'],
    obligatorios: ['sacramento'],
    mensajeObligatorios: 'El campo sacramento es obligatorio',
    reglas: [{
        campo: 'beneficiarios',
        valida: (d) => !(d.beneficiarios ?? []).find((b) => b.cedula && !cedulaValida(b.cedula)),
        mensaje: 'La cédula ingresada no es válida'
    }, {
        campo: 'beneficiarios',
        valida: (d) => (d.beneficiarios ?? []).every((b) => esRolBeneficiarioValido(b?.rol_beneficiario)),
        mensaje: MENSAJE_ROL_BENEFICIARIO
    }]
});

const esquemaAsignar = Object.freeze({
    campos: ['fecha_asignada', 'hora_inicio', 'hora_fin', 'id_capilla'],
    obligatorios: [],
    mensajeObligatorios: '',
    reglas: [{
        campo: 'fecha_asignada',
        valida: (d) => Boolean(d.fecha_asignada),
        mensaje: 'El campo fecha_asignada es obligatorio'
    }, {
        campo: 'hora_inicio',
        valida: (d) => Boolean(d.hora_inicio && d.hora_fin),
        mensaje: 'Los campos hora_inicio y hora_fin son obligatorios'
    }, {
        campo: 'hora_inicio',
        valida: (d) => d.hora_inicio < d.hora_fin,
        mensaje: 'La hora de inicio debe ser anterior a la hora de fin'
    }, {
        campo: 'fecha_asignada',
        valida: (d) => !esAnteriorAHoy(d.fecha_asignada),
        mensaje: 'La fecha asignada no puede ser anterior a la fecha actual'
    }]
});

const esquemaBeneficiario = Object.freeze({
    campos: ['id_solicitud', 'rol_beneficiario', 'nombres', 'apellidos', 'cedula', 'id_persona'],
    obligatorios: ['id_solicitud', 'rol_beneficiario'],
    mensajeObligatorios: 'Los campos id_solicitud y rol_beneficiario son obligatorios',
    reglas: [{
        campo: 'cedula',
        valida: (d) => !(d.cedula && !cedulaValida(d.cedula)),
        mensaje: 'La cédula ingresada no es válida'
    }, {
        campo: 'rol_beneficiario',
        valida: (d) => esRolBeneficiarioValido(d.rol_beneficiario),
        mensaje: MENSAJE_ROL_BENEFICIARIO
    }]
});

function toVerificarDuplicadaInput(query) {
    return validarEsquema(query, esquemaVerificarDuplicada);
}

/**
 * Los beneficiarios se entregan tal como llegan: la función de la base lee de cada
 * uno rol_beneficiario, nombres, apellidos, cedula, telefono e id_persona.
 */
function toRegistrarSolicitudInput(body, idUsuario) {
    const datos = validarEsquema(body, esquemaSolicitud);

    return Object.freeze({
        idUsuario,
        sacramento: datos.sacramento,
        modalidad: datos.modalidad,
        idCapilla: datos.id_capilla,
        idDocumento: datos.id_documento,
        beneficiarios: datos.beneficiarios
    });
}

function toAsignarSolicitudInput(body) {
    const datos = validarEsquema(body, esquemaAsignar);

    return Object.freeze({
        fechaAsignada: datos.fecha_asignada,
        horaInicio: datos.hora_inicio,
        horaFin: datos.hora_fin,
        idCapilla: datos.id_capilla
    });
}

function toRegistrarBeneficiarioInput(body) {
    const datos = validarEsquema(body, esquemaBeneficiario);

    return Object.freeze({
        idSolicitud: datos.id_solicitud,
        rolBeneficiario: datos.rol_beneficiario,
        nombres: datos.nombres,
        apellidos: datos.apellidos,
        cedula: datos.cedula,
        idPersona: datos.id_persona
    });
}

module.exports = {
    toVerificarDuplicadaInput,
    toRegistrarSolicitudInput,
    toAsignarSolicitudInput,
    toRegistrarBeneficiarioInput
};

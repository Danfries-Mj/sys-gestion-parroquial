const validarEsquema = require('../validation/validar-esquema');
const { cedulaValida } = require('../../utils/validators');

const esquemaInscripcion = Object.freeze({
    campos: ['nivel', 'id_capilla', 'monto', 'id_documento', 'id_laico'],
    obligatorios: ['nivel', 'id_capilla'],
    mensajeObligatorios: 'Los campos nivel e id_capilla son obligatorios',
    reglas: [{
        campo: 'id_documento',
        valida: (d) => Boolean(d.id_documento),
        mensaje: 'La foto del comprobante es obligatoria'
    }]
});

const esquemaInscrito = Object.freeze({
    campos: ['cedula', 'nombres', 'nivel', 'id_capilla', 'id_catequista', 'fecha_inscripcion', 'monto', 'comprobante', 'id_inscripcion'],
    obligatorios: ['cedula', 'nombres', 'nivel', 'id_capilla', 'fecha_inscripcion'],
    mensajeObligatorios: 'Los campos cedula, nombres, nivel, id_capilla y fecha_inscripcion son obligatorios',
    reglas: [{
        campo: 'cedula',
        valida: (d) => cedulaValida(d.cedula),
        mensaje: 'La cédula ingresada no es válida'
    }]
});

const esquemaEditarInscrito = Object.freeze({
    campos: ['id_catequista', 'estado', 'nota'],
    obligatorios: ['estado'],
    mensajeObligatorios: 'El campo estado es obligatorio'
});

const esquemaHistorial = Object.freeze({
    campos: ['id_inscrito', 'comprobante', 'estado_anterior', 'estado_nuevo', 'nota'],
    obligatorios: ['id_inscrito', 'estado_nuevo'],
    mensajeObligatorios: 'Los campos id_inscrito y estado_nuevo son obligatorios'
});

/**
 * Un Laico solo registra su propia solicitud; el personal de la parroquia la
 * registra a nombre de la persona que inscribe (id_laico en el cuerpo).
 */
function toRegistrarInscripcionInput(body, usuarioActual) {
    const datos = validarEsquema(body, Object.freeze({
        ...esquemaInscripcion,
        reglas: [...esquemaInscripcion.reglas, {
            campo: 'id_laico',
            valida: (d) => Boolean(usuarioActual.rol === 'Laico' ? usuarioActual.id_usuario : d.id_laico),
            mensaje: 'El campo id_laico es obligatorio cuando la solicitud la registra personal de la parroquia'
        }]
    }));

    return Object.freeze({
        idLaico: usuarioActual.rol === 'Laico' ? usuarioActual.id_usuario : datos.id_laico,
        nivel: datos.nivel,
        idCapilla: datos.id_capilla,
        monto: datos.monto,
        idDocumento: datos.id_documento
    });
}

function toRegistrarInscritoInput(body) {
    const datos = validarEsquema(body, esquemaInscrito);

    return Object.freeze({
        cedula: datos.cedula,
        nombres: datos.nombres,
        nivel: datos.nivel,
        idCapilla: datos.id_capilla,
        idCatequista: datos.id_catequista,
        fechaInscripcion: datos.fecha_inscripcion,
        monto: datos.monto,
        comprobante: datos.comprobante,
        idInscripcion: datos.id_inscripcion
    });
}

function toEditarInscritoInput(body) {
    const datos = validarEsquema(body, esquemaEditarInscrito);
    return Object.freeze({ idCatequista: datos.id_catequista, estado: datos.estado, nota: datos.nota });
}

function toRegistrarHistorialInput(body) {
    const datos = validarEsquema(body, esquemaHistorial);

    return Object.freeze({
        idInscrito: datos.id_inscrito,
        comprobante: datos.comprobante,
        estadoAnterior: datos.estado_anterior,
        estadoNuevo: datos.estado_nuevo,
        nota: datos.nota
    });
}

module.exports = {
    toRegistrarInscripcionInput,
    toRegistrarInscritoInput,
    toEditarInscritoInput,
    toRegistrarHistorialInput
};

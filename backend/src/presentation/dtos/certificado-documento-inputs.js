const validarEsquema = require('../validation/validar-esquema');
const { esAnteriorAHoy } = require('../validation/fechas');

const esquemaVerificarPrerequisito = Object.freeze({
    campos: ['id_persona', 'tipo'],
    obligatorios: ['id_persona', 'tipo'],
    mensajeObligatorios: 'Los parámetros id_persona y tipo son obligatorios'
});

const esquemaTipoCertificado = Object.freeze({
    campos: ['tipo', 'id_capilla', 'archivo_nombre', 'archivo_url', 'mime_type', 'id_persona'],
    obligatorios: ['tipo'],
    mensajeObligatorios: 'El campo tipo es obligatorio'
});

const esquemaEmitir = Object.freeze({
    campos: ['fecha_emision', 'archivo_url', 'archivo_nombre', 'mime_type'],
    obligatorios: ['fecha_emision'],
    mensajeObligatorios: 'El campo fecha_emision es obligatorio',
    reglas: [{
        campo: 'fecha_emision',
        valida: (d) => !esAnteriorAHoy(d.fecha_emision),
        mensaje: 'La fecha de emisión no puede ser anterior a la fecha actual'
    }]
});

const esquemaDocumento = Object.freeze({
    campos: ['tipo', 'archivo_nombre', 'archivo_url', 'mime_type'],
    obligatorios: ['archivo_nombre', 'archivo_url'],
    mensajeObligatorios: 'Los campos archivo_nombre y archivo_url son obligatorios',
    reglas: [{
        campo: 'archivo_url',
        valida: (d) => !(typeof d.archivo_url === 'string' && d.archivo_url.length < 100),
        mensaje: 'El archivo adjunto está vacío o es inválido'
    }]
});

function toVerificarPrerequisitoInput(query) {
    const datos = validarEsquema(query, esquemaVerificarPrerequisito);
    return Object.freeze({ idPersona: Number(datos.id_persona), tipo: datos.tipo });
}

/** Primero se exige el tipo; la persona se resuelve después (puede venir de la cuenta del Laico). */
function toTipoCertificadoInput(body) {
    return validarEsquema(body, esquemaTipoCertificado);
}

function toRegistrarCertificadoInput(datos, idPersona, esCreadoPorSacerdote) {
    validarEsquema({ id_persona: idPersona }, {
        campos: ['id_persona'],
        obligatorios: ['id_persona'],
        mensajeObligatorios: 'El campo id_persona es obligatorio'
    });

    return Object.freeze({
        idPersona,
        tipo: datos.tipo,
        idCapilla: datos.id_capilla,
        archivoNombre: datos.archivo_nombre,
        archivoUrl: datos.archivo_url,
        mimeType: datos.mime_type,
        esCreadoPorSacerdote
    });
}

function toEmitirCertificadoInput(body) {
    const datos = validarEsquema(body, esquemaEmitir);

    return Object.freeze({
        fechaEmision: datos.fecha_emision,
        archivoUrl: datos.archivo_url,
        archivoNombre: datos.archivo_nombre,
        mimeType: datos.mime_type
    });
}

function toRegistrarDocumentoInput(body) {
    const datos = validarEsquema(body, esquemaDocumento);

    return Object.freeze({
        tipo: datos.tipo,
        archivoNombre: datos.archivo_nombre,
        archivoUrl: datos.archivo_url,
        mimeType: datos.mime_type
    });
}

module.exports = {
    toVerificarPrerequisitoInput,
    toTipoCertificadoInput,
    toRegistrarCertificadoInput,
    toEmitirCertificadoInput,
    toRegistrarDocumentoInput
};

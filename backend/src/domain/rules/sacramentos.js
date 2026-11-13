const ErrorNegocio = require('../errors/error-negocio');

const SACRAMENTOS_VALIDOS = Object.freeze(['Bautizo', 'Primera Comunion', 'Confirmacion', 'Matrimonio']);

// Certificado que debe tener emitido quien pide cada sacramento.
const PRERREQUISITO_SOLICITUD = Object.freeze({
    'Bautizo': null,
    'Primera Comunion': 'Bautismo',
    'Confirmacion': 'Primera Comunion',
    'Matrimonio': 'Confirmacion'
});

// El sacramento de la solicitud no siempre se llama igual que el tipo de certificado
// (Bautizo -> Bautismo); Matrimonio no tiene certificado propio en este sistema.
const TIPO_CERTIFICADO_POR_SACRAMENTO = Object.freeze({
    'Bautizo': 'Bautismo',
    'Primera Comunion': 'Primera Comunion',
    'Confirmacion': 'Confirmacion',
    'Matrimonio': null
});

const TIPOS_CERTIFICADO = Object.freeze(['Bautismo', 'Primera Comunion', 'Confirmacion']);

// Certificado previo que exige cada tipo de certificado.
const PRERREQUISITO_CERTIFICADO = Object.freeze({
    'Bautismo': null,
    'Primera Comunion': 'Bautismo',
    'Confirmacion': 'Primera Comunion'
});

// Sacramento de catequesis que depende de cada tipo de certificado como prerrequisito.
const SACRAMENTO_DEPENDIENTE = Object.freeze({
    'Bautismo': 'Primera Comunion',
    'Primera Comunion': 'Confirmacion'
});

// El Sacerdote agenda los sacramentos de evento único; Primera Comunión y
// Confirmación son catequesis y las gestiona el Catequista de la capilla.
const SACRAMENTOS_SACERDOTE = Object.freeze(['Bautizo', 'Matrimonio']);
const SACRAMENTOS_CATEQUISTA = Object.freeze(['Primera Comunion', 'Confirmacion']);

function validarSacramento(sacramento) {
    if (!SACRAMENTOS_VALIDOS.includes(sacramento)) {
        throw new ErrorNegocio(`Sacramento inválido. Sacramentos permitidos: ${SACRAMENTOS_VALIDOS.join(', ')}`);
    }
}

function validarTipoCertificado(tipo) {
    if (!TIPOS_CERTIFICADO.includes(tipo)) {
        throw new ErrorNegocio(`Tipo inválido. Tipos permitidos: ${TIPOS_CERTIFICADO.join(', ')}`);
    }
}

module.exports = {
    SACRAMENTOS_VALIDOS,
    PRERREQUISITO_SOLICITUD,
    TIPO_CERTIFICADO_POR_SACRAMENTO,
    TIPOS_CERTIFICADO,
    PRERREQUISITO_CERTIFICADO,
    SACRAMENTO_DEPENDIENTE,
    SACRAMENTOS_SACERDOTE,
    SACRAMENTOS_CATEQUISTA,
    validarSacramento,
    validarTipoCertificado
};

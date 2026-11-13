const ErrorNegocio = require('../../../domain/errors/error-negocio');
const { CERTIFICADOS_REQUERIDOS } = require('../../../domain/rules/niveles-catequesis');

const MENSAJE_FALTAN_CERTIFICADOS = 'Falta certificados pendientes de subir';

/**
 * Reglas de certificados de los inscritos. Se validan por persona (vía cédula), no
 * por cuenta de usuario: un tercero inscrito sin cuenta igual puede tener
 * certificados propios asociados a su id_persona.
 */
async function validarCertificadosPrevios(personaRepository, certificadoRepository, cedula, nivel) {
    const requeridos = CERTIFICADOS_REQUERIDOS[nivel];
    if (!requeridos) {
        return;
    }

    const persona = await personaRepository.buscarPorCedula(cedula);
    if (!persona) {
        throw new ErrorNegocio(MENSAJE_FALTAN_CERTIFICADOS);
    }

    for (const tipo of requeridos) {
        const certificado = await certificadoRepository.buscarEmitido(persona.idPersona, tipo);
        if (!certificado) {
            throw new ErrorNegocio(MENSAJE_FALTAN_CERTIFICADOS);
        }
    }
}

/** No se inscribe (ni como Pendiente) a quien ya tiene el certificado de ese mismo nivel. */
async function validarSinCertificadoDelNivel(personaRepository, certificadoRepository, cedula, nivel) {
    const persona = await personaRepository.buscarPorCedula(cedula);
    if (!persona) return;

    const certificado = await certificadoRepository.buscarEmitido(persona.idPersona, nivel);
    if (certificado) {
        throw new ErrorNegocio(`Esta persona ya tiene el certificado de ${nivel} emitido. No se puede volver a inscribir en este nivel.`);
    }
}

/**
 * Un inscrito Finalizado con su certificado de catequesis Emitido es un registro
 * cerrado: no se puede editar ni eliminar.
 */
async function validarNoFinalizadoConCertificado(personaRepository, certificadoRepository, inscrito) {
    if (!inscrito.estaFinalizado()) return;

    const persona = await personaRepository.buscarPorCedula(inscrito.cedula);
    if (!persona) return;

    const certificado = await certificadoRepository.buscarEmitido(persona.idPersona, inscrito.nivel);
    if (certificado) {
        throw new ErrorNegocio('Este inscrito ya está Finalizado con el certificado emitido: no se puede editar ni eliminar.');
    }
}

module.exports = {
    validarCertificadosPrevios,
    validarSinCertificadoDelNivel,
    validarNoFinalizadoConCertificado
};

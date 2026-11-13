const ErrorNegocio = require('../../../domain/errors/error-negocio');
const { validarNivel } = require('../../../domain/rules/niveles-catequesis');

class RegistrarInscripcionCatequesis {
    constructor(inscripcionCatequesisRepository, usuarioRepository, certificadoRepository) {
        this.inscripcionCatequesisRepository = inscripcionCatequesisRepository;
        this.usuarioRepository = usuarioRepository;
        this.certificadoRepository = certificadoRepository;
    }

    async execute(datos) {
        validarNivel(datos.nivel);

        // No se permite una nueva solicitud de este nivel si el laico ya tiene una
        // aprobada vigente. Se levanta si esa inscripción se rechaza o se elimina.
        const yaAprobada = await this.inscripcionCatequesisRepository.existeAprobada(datos.idLaico, datos.nivel);
        if (yaAprobada) {
            throw new ErrorNegocio(`Ya tienes una inscripción de ${datos.nivel} aprobada. No puedes registrar otra mientras siga vigente.`);
        }

        // Tampoco si ya tiene el certificado de este nivel emitido (el tipo de certificado
        // usa el mismo nombre que el nivel de catequesis).
        const solicitante = await this.usuarioRepository.buscarPorId(datos.idLaico);
        if (solicitante?.idPersona) {
            const yaEmitido = await this.certificadoRepository.buscarEmitido(solicitante.idPersona, datos.nivel);
            if (yaEmitido) {
                throw new ErrorNegocio(`Ya tienes el certificado de ${datos.nivel} emitido. No puedes volver a solicitar este nivel.`);
            }
        }

        return this.inscripcionCatequesisRepository.crear({
            idLaico: datos.idLaico,
            nivel: datos.nivel,
            idCapilla: datos.idCapilla,
            monto: datos.monto || 5.00,
            idDocumento: datos.idDocumento
        });
    }
}

module.exports = RegistrarInscripcionCatequesis;

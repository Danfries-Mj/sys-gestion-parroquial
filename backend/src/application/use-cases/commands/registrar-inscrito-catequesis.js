const { validarNivel } = require('../../../domain/rules/niveles-catequesis');
const { validarCertificadosPrevios, validarSinCertificadoDelNivel } = require('./reglas-inscrito');

class RegistrarInscritoCatequesis {
    constructor(inscritoCatequesisRepository, personaRepository, certificadoRepository) {
        this.inscritoCatequesisRepository = inscritoCatequesisRepository;
        this.personaRepository = personaRepository;
        this.certificadoRepository = certificadoRepository;
    }

    async execute(datos) {
        validarNivel(datos.nivel);

        // Sin importar el estado con el que nazca: si ya tiene el certificado de este
        // nivel, no hay nada que inscribir.
        await validarSinCertificadoDelNivel(this.personaRepository, this.certificadoRepository, datos.cedula, datos.nivel);

        // El certificado prerrequisito solo se exige cuando el inscrito nace Activo. Si se
        // crea Pendiente, se promueve o se elimina cuando el Sacerdote resuelva el certificado.
        const estadoFinal = datos.estado || 'Pendiente';
        if (estadoFinal === 'Activo') {
            await validarCertificadosPrevios(this.personaRepository, this.certificadoRepository, datos.cedula, datos.nivel);
        }

        return this.inscritoCatequesisRepository.crear({
            idInscripcion: datos.idInscripcion || null,
            cedula: datos.cedula,
            nombres: datos.nombres,
            nivel: datos.nivel,
            idCapilla: datos.idCapilla,
            idCatequista: datos.idCatequista || null,
            fechaInscripcion: datos.fechaInscripcion,
            monto: datos.monto || 5.00,
            comprobante: datos.comprobante,
            estado: estadoFinal
        });
    }
}

module.exports = RegistrarInscritoCatequesis;

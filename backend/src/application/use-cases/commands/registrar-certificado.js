const ErrorNegocio = require('../../../domain/errors/error-negocio');
const CertificadoSpecification = require('../../../domain/specifications/certificado-specification');
const { validarTipoCertificado, PRERREQUISITO_CERTIFICADO } = require('../../../domain/rules/sacramentos');

class RegistrarCertificado {
    constructor(certificadoRepository) {
        this.certificadoRepository = certificadoRepository;
    }

    async execute(datos) {
        validarTipoCertificado(datos.tipo);

        // Una persona no puede tener dos certificados del mismo tipo.
        const existentes = await this.certificadoRepository.buscar(
            new CertificadoSpecification({ idPersona: datos.idPersona, tipo: datos.tipo })
        );
        if (existentes.length > 0) {
            throw new ErrorNegocio(`Ya existe un certificado de ${datos.tipo} registrado para esta persona.`);
        }

        const prerequisito = PRERREQUISITO_CERTIFICADO[datos.tipo];
        if (prerequisito) {
            const emitido = await this.certificadoRepository.buscarEmitido(datos.idPersona, prerequisito);
            if (!emitido) {
                throw new ErrorNegocio(`No cumple con el prerrequisito. Necesita el certificado de ${prerequisito} emitido.`);
            }
        }

        // Un certificado autosubido (sin revisar) nunca queda "Emitido" solo por traer un
        // archivo; solo cuando lo genera el propio Sacerdote el archivo se considera validado.
        const tieneArchivo = Boolean(datos.archivoUrl);
        const estado = datos.estado || (datos.esCreadoPorSacerdote && tieneArchivo ? 'Emitido' : 'Pendiente');
        const fechaEmision = (estado === 'Emitido' && !datos.fechaEmision) ?
            new Date().toISOString().slice(0, 10) :
            datos.fechaEmision;

        return this.certificadoRepository.crear({
            idPersona: datos.idPersona,
            tipo: datos.tipo,
            idCapilla: datos.idCapilla,
            archivoNombre: datos.archivoNombre,
            archivoUrl: datos.archivoUrl,
            mimeType: datos.mimeType,
            estado,
            fechaEmision
        });
    }
}

module.exports = RegistrarCertificado;

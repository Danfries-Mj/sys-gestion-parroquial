const CertificadoSpecification = require('../../../domain/specifications/certificado-specification');

class ListarCertificados {
    constructor(certificadoRepository, obtenerIdPersonaDeUsuario) {
        this.certificadoRepository = certificadoRepository;
        this.obtenerIdPersonaDeUsuario = obtenerIdPersonaDeUsuario;
    }

    /**
     * Un Laico solo consulta sus propios certificados, sin importar qué id_persona venga
     * en la consulta; los demás roles pueden consultar por id_persona para validar
     * prerrequisitos de terceros (que pueden no tener cuenta de usuario).
     */
    async execute(filtros, usuarioActual) {
        const idPersona = usuarioActual.rol === 'Laico' ?
            await this.obtenerIdPersonaDeUsuario.execute(usuarioActual.id_usuario) :
            filtros.idPersona;

        return this.certificadoRepository.buscar(new CertificadoSpecification({
            idPersona,
            tipo: filtros.tipo,
            estado: filtros.estado
        }));
    }
}

module.exports = ListarCertificados;

const { toResponseDto, toResponseDtoList } = require('../../application/mappers/certificado.mapper');
const {
    toVerificarPrerequisitoInput,
    toTipoCertificadoInput,
    toRegistrarCertificadoInput,
    toEmitirCertificadoInput
} = require('../dtos/certificado-documento-inputs');
const conContexto = require('../errors/con-contexto');

class CertificadoController {
    constructor(
        listarCertificados,
        obtenerCertificadoPorId,
        verificarPrerequisitoCertificado,
        obtenerIdPersonaDeUsuario,
        registrarCertificado,
        emitirCertificado,
        rechazarCertificado,
        eliminarCertificado
    ) {
        this.listarCertificados = listarCertificados;
        this.obtenerCertificadoPorId = obtenerCertificadoPorId;
        this.verificarPrerequisitoCertificado = verificarPrerequisitoCertificado;
        this.obtenerIdPersonaDeUsuario = obtenerIdPersonaDeUsuario;
        this.registrarCertificado = registrarCertificado;
        this.emitirCertificado = emitirCertificado;
        this.rechazarCertificado = rechazarCertificado;
        this.eliminarCertificado = eliminarCertificado;
    }

    listar = async(req, res, next) => {
        try {
            const certificados = await this.listarCertificados.execute({
                tipo: req.query.tipo,
                estado: req.query.estado,
                idPersona: req.query.id_persona
            }, req.usuario);

            res.json({ mensaje: 'Listado de certificados', total: certificados.length, certificados: toResponseDtoList(certificados) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const certificado = await this.obtenerCertificadoPorId.execute(Number(req.params.id));

            if (!certificado) {
                return res.status(404).json({ mensaje: 'Certificado no encontrado' });
            }

            res.json({ mensaje: 'Certificado encontrado', certificado: toResponseDto(certificado) });
        } catch (error) {
            next(error);
        }
    };

    verificarPrerequisito = async(req, res, next) => {
        try {
            const { idPersona, tipo } = toVerificarPrerequisitoInput(req.query);
            const resultado = await this.verificarPrerequisitoCertificado.execute(idPersona, tipo);
            res.json({ mensaje: 'Verificación de prerrequisito completada', ...resultado });
        } catch (error) {
            next(conContexto(error, 'Error al verificar el prerrequisito del certificado'));
        }
    };

    /**
     * Un Laico sube por defecto su propio certificado (su id_persona sale de su cuenta),
     * pero también puede adjuntar el de un tercero (id_persona explícito).
     */
    registrar = async(req, res, next) => {
        try {
            const datos = toTipoCertificadoInput(req.body);
            let idPersona = datos.id_persona;
            if (req.usuario.rol === 'Laico' && !idPersona) {
                idPersona = await this.obtenerIdPersonaDeUsuario.execute(req.usuario.id_usuario);
            }

            const entrada = toRegistrarCertificadoInput(datos, idPersona, req.usuario.rol === 'Sacerdote');
            const certificado = await this.registrarCertificado.execute(entrada);

            res.status(201).json({ mensaje: 'Solicitud de certificado registrada correctamente', certificado: toResponseDto(certificado) });
        } catch (error) {
            next(conContexto(error, 'Error al registrar solicitud de certificado'));
        }
    };

    emitir = async(req, res, next) => {
        try {
            const datos = toEmitirCertificadoInput(req.body);
            const certificado = await this.emitirCertificado.execute(Number(req.params.id), datos, req.usuario.id_usuario);

            if (!certificado) {
                return res.status(404).json({ mensaje: 'Certificado no encontrado' });
            }

            res.json({ mensaje: 'Certificado emitido correctamente', certificado: toResponseDto(certificado) });
        } catch (error) {
            next(error);
        }
    };

    rechazar = async(req, res, next) => {
        try {
            const certificado = await this.rechazarCertificado.execute(Number(req.params.id));

            if (!certificado) {
                return res.status(404).json({ mensaje: 'Certificado no encontrado' });
            }

            res.json({ mensaje: 'Certificado rechazado correctamente', certificado: toResponseDto(certificado) });
        } catch (error) {
            next(conContexto(error, 'Error al rechazar certificado'));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const certificado = await this.eliminarCertificado.execute(Number(req.params.id));

            if (!certificado) {
                return res.status(404).json({ mensaje: 'Certificado no encontrado' });
            }

            res.json({ mensaje: 'Certificado eliminado correctamente', certificado: toResponseDto(certificado) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = CertificadoController;

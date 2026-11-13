const { toResponseDto, toResponseDtoList } = require('../../application/mappers/documento.mapper');
const { toRegistrarDocumentoInput } = require('../dtos/certificado-documento-inputs');
const conContexto = require('../errors/con-contexto');

class DocumentoController {
    constructor(listarDocumentos, obtenerDocumentoPorId, registrarDocumento, eliminarDocumento) {
        this.listarDocumentos = listarDocumentos;
        this.obtenerDocumentoPorId = obtenerDocumentoPorId;
        this.registrarDocumento = registrarDocumento;
        this.eliminarDocumento = eliminarDocumento;
    }

    listar = async(req, res, next) => {
        try {
            const documentos = await this.listarDocumentos.execute(req.usuario);
            res.json({ mensaje: 'Listado de documentos', total: documentos.length, documentos: toResponseDtoList(documentos) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const documento = await this.obtenerDocumentoPorId.execute(Number(req.params.id), req.usuario);

            if (!documento) {
                return res.status(404).json({ mensaje: 'Documento no encontrado' });
            }

            res.json({ mensaje: 'Documento encontrado', documento: toResponseDto(documento) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const documento = await this.registrarDocumento.execute(toRegistrarDocumentoInput(req.body), req.usuario.id_usuario);
            res.status(201).json({ mensaje: 'Documento registrado correctamente', documento: toResponseDto(documento) });
        } catch (error) {
            next(conContexto(error, 'Error al registrar documento'));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const documento = await this.eliminarDocumento.execute(Number(req.params.id), req.usuario);

            if (!documento) {
                return res.status(404).json({ mensaje: 'Documento no encontrado' });
            }

            res.json({ mensaje: 'Documento eliminado correctamente', documento: toResponseDto(documento) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = DocumentoController;

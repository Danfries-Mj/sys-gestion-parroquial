const { toResponseDto, toResponseDtoList } = require('../../application/mappers/cierre-mes.mapper');
const { toGenerarCierreInput } = require('../dtos/finanzas-inputs');
const ErrorDuplicado = require('../../domain/errors/error-duplicado');
const ErrorNegocio = require('../../domain/errors/error-negocio');
const conContexto = require('../errors/con-contexto');

class CierreMesController {
    constructor(listarCierres, obtenerCierrePorId, generarCierre, eliminarCierre) {
        this.listarCierres = listarCierres;
        this.obtenerCierrePorId = obtenerCierrePorId;
        this.generarCierre = generarCierre;
        this.eliminarCierre = eliminarCierre;
    }

    listar = async(req, res, next) => {
        try {
            const cierres = await this.listarCierres.execute(req.usuario);
            res.json({ mensaje: 'Listado de cierres mensuales', total: cierres.length, cierres: toResponseDtoList(cierres) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const cierre = await this.obtenerCierrePorId.execute(Number(req.params.id));

            if (!cierre) {
                return res.status(404).json({ mensaje: 'Cierre mensual no encontrado' });
            }

            res.json({ mensaje: 'Cierre mensual encontrado', cierre: toResponseDto(cierre) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const cierre = await this.generarCierre.execute(toGenerarCierreInput(req.body), req.usuario);
            res.status(201).json({ mensaje: 'Cierre mensual generado correctamente', cierre: toResponseDto(cierre) });
        } catch (error) {
            next(conContexto(error, 'Error al generar cierre mensual', [ErrorNegocio, ErrorDuplicado]));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const cierre = await this.eliminarCierre.execute(Number(req.params.id));

            if (!cierre) {
                return res.status(404).json({ mensaje: 'Cierre mensual no encontrado' });
            }

            res.json({ mensaje: 'Cierre mensual eliminado correctamente', cierre: toResponseDto(cierre) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = CierreMesController;

const { toResponseDto, toResponseDtoList } = require('../../application/mappers/historial-inscrito.mapper');
const { toRegistrarHistorialInput } = require('../dtos/catequesis-inputs');

class HistorialInscritoController {
    constructor(listarHistorialInscrito, obtenerHistorialInscritoPorId, registrarHistorialInscrito) {
        this.listarHistorialInscrito = listarHistorialInscrito;
        this.obtenerHistorialInscritoPorId = obtenerHistorialInscritoPorId;
        this.registrarHistorialInscrito = registrarHistorialInscrito;
    }

    listarPorInscrito = async(req, res, next) => {
        try {
            const historial = await this.listarHistorialInscrito.execute(Number(req.params.idInscrito));
            res.json({ mensaje: 'Historial del inscrito', total: historial.length, historial: toResponseDtoList(historial) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const registro = await this.obtenerHistorialInscritoPorId.execute(Number(req.params.id));

            if (!registro) {
                return res.status(404).json({ mensaje: 'Registro de historial no encontrado' });
            }

            res.json({ mensaje: 'Registro de historial encontrado', registro: toResponseDto(registro) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const registro = await this.registrarHistorialInscrito.execute(toRegistrarHistorialInput(req.body));
            res.status(201).json({ mensaje: 'Historial registrado correctamente', registro: toResponseDto(registro) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = HistorialInscritoController;

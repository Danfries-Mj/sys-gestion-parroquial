const { toResponseDto, toResponseDtoList } = require('../../application/mappers/capilla.mapper');
const { toCrearCapillaInput, toActualizarCapillaInput } = require('../dtos/capilla-inputs');

class CapillaController {
    constructor(listarCapillas, obtenerCapillaPorId, crearCapilla, actualizarCapilla, eliminarCapilla) {
        this.listarCapillas = listarCapillas;
        this.obtenerCapillaPorId = obtenerCapillaPorId;
        this.crearCapilla = crearCapilla;
        this.actualizarCapilla = actualizarCapilla;
        this.eliminarCapilla = eliminarCapilla;
    }

    listar = async(req, res, next) => {
        try {
            const capillas = await this.listarCapillas.execute();
            res.json({ mensaje: 'Listado de capillas', total: capillas.length, capillas: toResponseDtoList(capillas) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const capilla = await this.obtenerCapillaPorId.execute(Number(req.params.id));

            if (!capilla) {
                return res.status(404).json({ mensaje: 'Capilla no encontrada' });
            }

            res.json({ mensaje: 'Capilla encontrada', capilla: toResponseDto(capilla) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const capilla = await this.crearCapilla.execute(toCrearCapillaInput(req.body));
            res.status(201).json({ mensaje: 'Capilla creada correctamente', capilla: toResponseDto(capilla) });
        } catch (error) {
            next(error);
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toActualizarCapillaInput(req.body);
            const capilla = await this.actualizarCapilla.execute(Number(req.params.id), datos);

            if (!capilla) {
                return res.status(404).json({ mensaje: 'Capilla no encontrada' });
            }

            res.json({ mensaje: 'Capilla actualizada correctamente', capilla: toResponseDto(capilla) });
        } catch (error) {
            next(error);
        }
    };

    borrar = async(req, res, next) => {
        try {
            const capilla = await this.eliminarCapilla.execute(Number(req.params.id));

            if (!capilla) {
                return res.status(404).json({ mensaje: 'Capilla no encontrada' });
            }

            res.json({ mensaje: 'Capilla eliminada correctamente', capilla: toResponseDto(capilla) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = CapillaController;

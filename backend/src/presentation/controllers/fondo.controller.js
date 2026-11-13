const { toResponseDto, toResponseDtoList } = require('../../application/mappers/fondo.mapper');
const { toCrearFondoInput, toEditarFondoInput } = require('../dtos/finanzas-inputs');

class FondoController {
    constructor(listarFondos, obtenerFondoPorId, crearFondo, actualizarFondo, eliminarFondo) {
        this.listarFondos = listarFondos;
        this.obtenerFondoPorId = obtenerFondoPorId;
        this.crearFondo = crearFondo;
        this.actualizarFondo = actualizarFondo;
        this.eliminarFondo = eliminarFondo;
    }

    listar = async(req, res, next) => {
        try {
            const fondos = await this.listarFondos.execute(req.usuario);
            res.json({ mensaje: 'Listado de fondos', total: fondos.length, fondos: toResponseDtoList(fondos) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const fondo = await this.obtenerFondoPorId.execute(Number(req.params.id));

            if (!fondo) {
                return res.status(404).json({ mensaje: 'Fondo no encontrado' });
            }

            res.json({ mensaje: 'Fondo encontrado', fondo: toResponseDto(fondo) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const fondo = await this.crearFondo.execute(toCrearFondoInput(req.body));
            res.status(201).json({ mensaje: 'Fondo creado correctamente', fondo: toResponseDto(fondo) });
        } catch (error) {
            next(error);
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toEditarFondoInput(req.body);
            const fondo = await this.actualizarFondo.execute(Number(req.params.id), datos, req.usuario);

            if (!fondo) {
                return res.status(404).json({ mensaje: 'Fondo no encontrado' });
            }

            res.json({ mensaje: 'Fondo actualizado correctamente', fondo: toResponseDto(fondo) });
        } catch (error) {
            next(error);
        }
    };

    borrar = async(req, res, next) => {
        try {
            const fondo = await this.eliminarFondo.execute(Number(req.params.id));

            if (!fondo) {
                return res.status(404).json({ mensaje: 'Fondo no encontrado' });
            }

            res.json({ mensaje: 'Fondo eliminado correctamente', fondo: toResponseDto(fondo) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = FondoController;

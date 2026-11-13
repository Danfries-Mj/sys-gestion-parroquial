const { toResponseDto, toResponseDtoList } = require('../../application/mappers/acta.mapper');
const { toRegistrarActaInput, toEditarActaInput } = require('../dtos/comunicacion-inputs');
const conContexto = require('../errors/con-contexto');

class ActaController {
    constructor(listarActas, obtenerActaPorId, registrarActa, actualizarActa, eliminarActa) {
        this.listarActas = listarActas;
        this.obtenerActaPorId = obtenerActaPorId;
        this.registrarActa = registrarActa;
        this.actualizarActa = actualizarActa;
        this.eliminarActa = eliminarActa;
    }

    listar = async(req, res, next) => {
        try {
            const actas = await this.listarActas.execute({ idCapilla: req.query.id_capilla, tipo: req.query.tipo }, req.usuario);
            res.json({ mensaje: 'Listado de actas', total: actas.length, actas: toResponseDtoList(actas) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const acta = await this.obtenerActaPorId.execute(Number(req.params.id), req.usuario);

            if (!acta) {
                return res.status(404).json({ mensaje: 'Acta no encontrada' });
            }

            res.json({ mensaje: 'Acta encontrada', acta: toResponseDto(acta) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const acta = await this.registrarActa.execute(toRegistrarActaInput(req.body), req.usuario);
            res.status(201).json({ mensaje: 'Acta registrada correctamente', acta: toResponseDto(acta) });
        } catch (error) {
            next(conContexto(error, 'Error al registrar acta'));
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toEditarActaInput(req.body);
            const acta = await this.actualizarActa.execute(Number(req.params.id), datos, req.usuario);

            if (!acta) {
                return res.status(404).json({ mensaje: 'Acta no encontrada' });
            }

            res.json({ mensaje: 'Acta actualizada correctamente', acta: toResponseDto(acta) });
        } catch (error) {
            next(conContexto(error, 'Error al actualizar acta'));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const acta = await this.eliminarActa.execute(Number(req.params.id));

            if (!acta) {
                return res.status(404).json({ mensaje: 'Acta no encontrada' });
            }

            res.json({ mensaje: 'Acta eliminada correctamente', acta: toResponseDto(acta) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = ActaController;

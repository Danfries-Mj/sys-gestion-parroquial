const { toResponseDto, toResponseDtoList } = require('../../application/mappers/comunicado.mapper');
const { toComunicadoInput } = require('../dtos/comunicacion-inputs');
const conContexto = require('../errors/con-contexto');

class ComunicadoController {
    constructor(listarComunicadosPublicos, listarComunicados, obtenerComunicadoPorId, crearComunicado, actualizarComunicado, eliminarComunicado) {
        this.listarComunicadosPublicos = listarComunicadosPublicos;
        this.listarComunicados = listarComunicados;
        this.obtenerComunicadoPorId = obtenerComunicadoPorId;
        this.crearComunicado = crearComunicado;
        this.actualizarComunicado = actualizarComunicado;
        this.eliminarComunicado = eliminarComunicado;
    }

    listarPublicos = async(req, res, next) => {
        try {
            const comunicados = await this.listarComunicadosPublicos.execute(req.query.id_capilla);
            res.json({
                mensaje: 'Listado de comunicados publicados',
                total: comunicados.length,
                comunicados: toResponseDtoList(comunicados)
            });
        } catch (error) {
            next(error);
        }
    };

    listar = async(req, res, next) => {
        try {
            const comunicados = await this.listarComunicados.execute(
                { idCapilla: req.query.id_capilla, estado: req.query.estado }, req.usuario
            );
            res.json({ mensaje: 'Listado de comunicados', total: comunicados.length, comunicados: toResponseDtoList(comunicados) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const comunicado = await this.obtenerComunicadoPorId.execute(Number(req.params.id));

            if (!comunicado) {
                return res.status(404).json({ mensaje: 'Comunicado no encontrado' });
            }

            res.json({ mensaje: 'Comunicado encontrado', comunicado: toResponseDto(comunicado) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const comunicado = await this.crearComunicado.execute(toComunicadoInput(req.body), req.usuario);
            res.status(201).json({ mensaje: 'Comunicado creado correctamente', comunicado: toResponseDto(comunicado) });
        } catch (error) {
            next(conContexto(error, 'Error al crear comunicado'));
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toComunicadoInput(req.body);
            const comunicado = await this.actualizarComunicado.execute(Number(req.params.id), datos, req.usuario);

            if (!comunicado) {
                return res.status(404).json({ mensaje: 'Comunicado no encontrado' });
            }

            res.json({ mensaje: 'Comunicado actualizado correctamente', comunicado: toResponseDto(comunicado) });
        } catch (error) {
            next(conContexto(error, 'Error al actualizar comunicado'));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const comunicado = await this.eliminarComunicado.execute(Number(req.params.id));

            if (!comunicado) {
                return res.status(404).json({ mensaje: 'Comunicado no encontrado' });
            }

            res.json({ mensaje: 'Comunicado eliminado correctamente', comunicado: toResponseDto(comunicado) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = ComunicadoController;

const { toResponseDto, toResponseDtoList } = require('../../application/mappers/evento.mapper');
const { toCrearEventoInput, toEditarEventoInput } = require('../dtos/evento-inputs');
const ErrorNegocio = require('../../domain/errors/error-negocio');
const ErrorDuplicado = require('../../domain/errors/error-duplicado');
const conContexto = require('../errors/con-contexto');

/** En crear/editar, el sistema original respondía { mensaje: detalle, error: detalle }. */
const conDetalleComoMensaje = (error) => conContexto(error, error.message, [ErrorNegocio, ErrorDuplicado]);

class EventoController {
    constructor(listarEventos, obtenerEventoPorId, crearEvento, actualizarEvento, eliminarEvento) {
        this.listarEventos = listarEventos;
        this.obtenerEventoPorId = obtenerEventoPorId;
        this.crearEvento = crearEvento;
        this.actualizarEvento = actualizarEvento;
        this.eliminarEvento = eliminarEvento;
    }

    listar = async(req, res, next) => {
        try {
            const eventos = await this.listarEventos.execute({
                idCapilla: req.query.id_capilla,
                tipoAmbito: req.query.tipo_ambito,
                estado: req.query.estado
            });

            res.json({ mensaje: 'Listado de eventos', total: eventos.length, eventos: toResponseDtoList(eventos) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const evento = await this.obtenerEventoPorId.execute(Number(req.params.id));

            if (!evento) {
                return res.status(404).json({ mensaje: 'Evento no encontrado' });
            }

            res.json({ mensaje: 'Evento encontrado', evento: toResponseDto(evento) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const evento = await this.crearEvento.execute(toCrearEventoInput(req.body), req.usuario);
            res.status(201).json({ mensaje: 'Evento creado correctamente', evento: toResponseDto(evento) });
        } catch (error) {
            next(conDetalleComoMensaje(error));
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toEditarEventoInput(req.body);
            const evento = await this.actualizarEvento.execute(Number(req.params.id), datos, req.usuario);

            if (!evento) {
                return res.status(404).json({ mensaje: 'Evento no encontrado' });
            }

            res.json({ mensaje: 'Evento actualizado correctamente', evento: toResponseDto(evento) });
        } catch (error) {
            next(conDetalleComoMensaje(error));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const evento = await this.eliminarEvento.execute(Number(req.params.id), req.usuario);

            if (!evento) {
                return res.status(404).json({ mensaje: 'Evento no encontrado' });
            }

            res.json({ mensaje: 'Evento eliminado correctamente', evento: toResponseDto(evento) });
        } catch (error) {
            next(conContexto(error, 'Error al eliminar evento'));
        }
    };
}

module.exports = EventoController;

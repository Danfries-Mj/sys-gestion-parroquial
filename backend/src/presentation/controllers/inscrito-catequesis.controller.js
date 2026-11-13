const { toResponseDto, toResponseDtoList } = require('../../application/mappers/inscrito-catequesis.mapper');
const { toRegistrarInscritoInput, toEditarInscritoInput } = require('../dtos/catequesis-inputs');
const conContexto = require('../errors/con-contexto');

/** En registrar/editar/eliminar, el sistema original respondía { mensaje: detalle, error: detalle }. */
const conDetalleComoMensaje = (error) => conContexto(error, error.message);

class InscritoCatequesisController {
    constructor(listarInscritos, obtenerInscritoPorId, registrarInscrito, actualizarInscrito, eliminarInscrito) {
        this.listarInscritos = listarInscritos;
        this.obtenerInscritoPorId = obtenerInscritoPorId;
        this.registrarInscrito = registrarInscrito;
        this.actualizarInscrito = actualizarInscrito;
        this.eliminarInscrito = eliminarInscrito;
    }

    listar = async(req, res, next) => {
        try {
            const inscritos = await this.listarInscritos.execute({
                idCapilla: req.query.id_capilla,
                nivel: req.query.nivel,
                estado: req.query.estado,
                nombre: req.query.nombre
            }, req.usuario);

            res.json({ mensaje: 'Listado de inscritos en catequesis', total: inscritos.length, inscritos: toResponseDtoList(inscritos) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const inscrito = await this.obtenerInscritoPorId.execute(Number(req.params.id));

            if (!inscrito) {
                return res.status(404).json({ mensaje: 'Inscrito no encontrado' });
            }

            res.json({ mensaje: 'Inscrito encontrado', inscrito: toResponseDto(inscrito) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const inscrito = await this.registrarInscrito.execute(toRegistrarInscritoInput(req.body));
            res.status(201).json({ mensaje: 'Inscrito registrado correctamente', inscrito: toResponseDto(inscrito) });
        } catch (error) {
            next(conDetalleComoMensaje(error));
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toEditarInscritoInput(req.body);
            const inscrito = await this.actualizarInscrito.execute(Number(req.params.id), datos);

            if (!inscrito) {
                return res.status(404).json({ mensaje: 'Inscrito no encontrado' });
            }

            res.json({ mensaje: 'Inscrito actualizado correctamente', inscrito: toResponseDto(inscrito) });
        } catch (error) {
            next(conDetalleComoMensaje(error));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const inscrito = await this.eliminarInscrito.execute(Number(req.params.id));

            if (!inscrito) {
                return res.status(404).json({ mensaje: 'Inscrito no encontrado' });
            }

            res.json({ mensaje: 'Inscrito eliminado correctamente', inscrito: toResponseDto(inscrito) });
        } catch (error) {
            next(conDetalleComoMensaje(error));
        }
    };
}

module.exports = InscritoCatequesisController;

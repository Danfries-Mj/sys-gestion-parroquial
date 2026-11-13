const { toResponseDto, toResponseDtoList } = require('../../application/mappers/eucaristia.mapper');
const { toEucaristiaInput } = require('../dtos/eucaristia-inputs');
const ErrorDuplicado = require('../../domain/errors/error-duplicado');
const conContexto = require('../errors/con-contexto');

class EucaristiaController {
    constructor(
        listarEucaristias,
        obtenerEucaristiaPorId,
        crearEucaristia,
        actualizarEucaristia,
        marcarEucaristiasRealizadas,
        eliminarEucaristia
    ) {
        this.listarEucaristias = listarEucaristias;
        this.obtenerEucaristiaPorId = obtenerEucaristiaPorId;
        this.crearEucaristia = crearEucaristia;
        this.actualizarEucaristia = actualizarEucaristia;
        this.marcarEucaristiasRealizadas = marcarEucaristiasRealizadas;
        this.eliminarEucaristia = eliminarEucaristia;
    }

    listar = async(req, res, next) => {
        try {
            const eucaristias = await this.listarEucaristias.execute({
                idCapilla: req.query.id_capilla,
                diaSemana: req.query.dia_semana,
                estado: req.query.estado
            });

            res.json({
                mensaje: 'Listado de horarios de eucaristías',
                total: eucaristias.length,
                eucaristias: toResponseDtoList(eucaristias)
            });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const eucaristia = await this.obtenerEucaristiaPorId.execute(Number(req.params.id));

            if (!eucaristia) {
                return res.status(404).json({ mensaje: 'Horario de eucaristía no encontrado' });
            }

            res.json({ mensaje: 'Horario de eucaristía encontrado', eucaristia: toResponseDto(eucaristia) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const eucaristia = await this.crearEucaristia.execute(toEucaristiaInput(req.body));

            res.status(201).json({
                mensaje: 'Horario de eucaristía creado correctamente',
                eucaristia: toResponseDto(eucaristia)
            });
        } catch (error) {
            next(conContexto(error, 'Error al crear horario de eucaristía', [ErrorDuplicado]));
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toEucaristiaInput(req.body);
            const eucaristia = await this.actualizarEucaristia.execute(Number(req.params.id), datos);

            if (!eucaristia) {
                return res.status(404).json({ mensaje: 'Horario de eucaristía no encontrado' });
            }

            res.json({
                mensaje: 'Horario de eucaristía actualizado correctamente',
                eucaristia: toResponseDto(eucaristia)
            });
        } catch (error) {
            next(conContexto(error, 'Error al actualizar horario de eucaristía', [ErrorDuplicado]));
        }
    };

    marcarRealizadas = async(req, res, next) => {
        try {
            const eucaristias = await this.marcarEucaristiasRealizadas.execute();

            res.json({
                mensaje: 'Misas pasadas actualizadas a Realizada',
                total: eucaristias.length,
                eucaristias: toResponseDtoList(eucaristias)
            });
        } catch (error) {
            next(error);
        }
    };

    borrar = async(req, res, next) => {
        try {
            const eucaristia = await this.eliminarEucaristia.execute(Number(req.params.id));

            if (!eucaristia) {
                return res.status(404).json({ mensaje: 'Horario de eucaristía no encontrado' });
            }

            res.json({ mensaje: 'Horario de eucaristía eliminado correctamente', eucaristia: toResponseDto(eucaristia) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = EucaristiaController;

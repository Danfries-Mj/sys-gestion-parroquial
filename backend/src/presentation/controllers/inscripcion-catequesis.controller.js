const { toResponseDto, toResponseDtoList } = require('../../application/mappers/inscripcion-catequesis.mapper');
const { toRegistrarInscripcionInput } = require('../dtos/catequesis-inputs');
const conContexto = require('../errors/con-contexto');

class InscripcionCatequesisController {
    constructor(
        listarInscripciones,
        obtenerInscripcionPorId,
        registrarInscripcion,
        aprobarInscripcion,
        rechazarInscripcion,
        eliminarInscripcion
    ) {
        this.listarInscripciones = listarInscripciones;
        this.obtenerInscripcionPorId = obtenerInscripcionPorId;
        this.registrarInscripcion = registrarInscripcion;
        this.aprobarInscripcion = aprobarInscripcion;
        this.rechazarInscripcion = rechazarInscripcion;
        this.eliminarInscripcion = eliminarInscripcion;
    }

    listar = async(req, res, next) => {
        try {
            const inscripciones = await this.listarInscripciones.execute({
                idCapilla: req.query.id_capilla,
                nivel: req.query.nivel,
                estado: req.query.estado
            }, req.usuario);

            res.json({
                mensaje: 'Listado de solicitudes de inscripción a catequesis',
                total: inscripciones.length,
                inscripciones: toResponseDtoList(inscripciones)
            });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const inscripcion = await this.obtenerInscripcionPorId.execute(Number(req.params.id));

            if (!inscripcion) {
                return res.status(404).json({ mensaje: 'Solicitud de inscripción no encontrada' });
            }

            res.json({ mensaje: 'Solicitud de inscripción encontrada', inscripcion: toResponseDto(inscripcion) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const inscripcion = await this.registrarInscripcion.execute(toRegistrarInscripcionInput(req.body, req.usuario));

            res.status(201).json({
                mensaje: 'Solicitud de inscripción enviada correctamente, queda pendiente de validación',
                inscripcion: toResponseDto(inscripcion)
            });
        } catch (error) {
            next(conContexto(error, error.message));
        }
    };

    aprobar = async(req, res, next) => {
        try {
            const inscripcion = await this.aprobarInscripcion.execute(Number(req.params.id), req.usuario.id_usuario);

            if (!inscripcion) {
                return res.status(404).json({ mensaje: 'Solicitud de inscripción no encontrada' });
            }

            res.json({ mensaje: 'Solicitud de inscripción aprobada correctamente', inscripcion: toResponseDto(inscripcion) });
        } catch (error) {
            next(error);
        }
    };

    rechazar = async(req, res, next) => {
        try {
            const inscripcion = await this.rechazarInscripcion.execute(Number(req.params.id), req.usuario.id_usuario);

            if (!inscripcion) {
                return res.status(404).json({ mensaje: 'Solicitud de inscripción no encontrada' });
            }

            res.json({ mensaje: 'Solicitud de inscripción rechazada correctamente', inscripcion: toResponseDto(inscripcion) });
        } catch (error) {
            next(error);
        }
    };

    borrar = async(req, res, next) => {
        try {
            const inscripcion = await this.eliminarInscripcion.execute(Number(req.params.id));

            if (!inscripcion) {
                return res.status(404).json({ mensaje: 'Solicitud de inscripción no encontrada' });
            }

            res.json({ mensaje: 'Solicitud de inscripción eliminada correctamente', inscripcion: toResponseDto(inscripcion) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = InscripcionCatequesisController;

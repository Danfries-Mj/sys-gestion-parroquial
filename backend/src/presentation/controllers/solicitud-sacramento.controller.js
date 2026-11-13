const { toResponseDto, toResponseDtoList } = require('../../application/mappers/solicitud-sacramento.mapper');
const { toVerificarDuplicadaInput, toRegistrarSolicitudInput, toAsignarSolicitudInput } = require('../dtos/sacramentos-inputs');
const conContexto = require('../errors/con-contexto');

class SolicitudSacramentoController {
    constructor(
        listarSolicitudes,
        obtenerSolicitudPorId,
        verificarSolicitudDuplicada,
        registrarSolicitud,
        asignarSolicitud,
        aprobarSolicitud,
        rechazarSolicitud,
        eliminarSolicitud
    ) {
        this.listarSolicitudes = listarSolicitudes;
        this.obtenerSolicitudPorId = obtenerSolicitudPorId;
        this.verificarSolicitudDuplicada = verificarSolicitudDuplicada;
        this.registrarSolicitud = registrarSolicitud;
        this.asignarSolicitud = asignarSolicitud;
        this.aprobarSolicitud = aprobarSolicitud;
        this.rechazarSolicitud = rechazarSolicitud;
        this.eliminarSolicitud = eliminarSolicitud;
    }

    listar = async(req, res, next) => {
        try {
            const solicitudes = await this.listarSolicitudes.execute({
                sacramento: req.query.sacramento,
                estado: req.query.estado
            }, req.usuario);

            res.json({
                mensaje: 'Listado de solicitudes de sacramentos',
                total: solicitudes.length,
                solicitudes: toResponseDtoList(solicitudes)
            });
        } catch (error) {
            next(error);
        }
    };

    verificarDuplicada = async(req, res, next) => {
        try {
            const { cedula, sacramento } = toVerificarDuplicadaInput(req.query);
            const duplicada = await this.verificarSolicitudDuplicada.execute(cedula, sacramento);
            res.json({ mensaje: 'Verificación de solicitud duplicada completada', duplicada });
        } catch (error) {
            next(conContexto(error, 'Error al verificar solicitud duplicada'));
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const solicitud = await this.obtenerSolicitudPorId.execute(Number(req.params.id));

            if (!solicitud) {
                return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            }

            res.json({ mensaje: 'Solicitud encontrada', solicitud: toResponseDto(solicitud) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const solicitud = await this.registrarSolicitud.execute(toRegistrarSolicitudInput(req.body, req.usuario.id_usuario));

            res.status(201).json({
                mensaje: 'Solicitud enviada correctamente, queda pendiente de asignación',
                solicitud: toResponseDto(solicitud)
            });
        } catch (error) {
            next(conContexto(error, error.message));
        }
    };

    asignar = async(req, res, next) => {
        try {
            const datos = toAsignarSolicitudInput(req.body);
            const solicitud = await this.asignarSolicitud.execute(Number(req.params.id), datos);

            if (!solicitud) {
                return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            }

            res.json({ mensaje: 'Solicitud asignada correctamente', solicitud: toResponseDto(solicitud) });
        } catch (error) {
            next(error);
        }
    };

    aprobar = async(req, res, next) => {
        try {
            const solicitud = await this.aprobarSolicitud.execute(Number(req.params.id));

            if (!solicitud) {
                return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            }

            res.json({ mensaje: 'Solicitud aprobada correctamente', solicitud: toResponseDto(solicitud) });
        } catch (error) {
            next(conContexto(error, 'Error al aprobar solicitud'));
        }
    };

    rechazar = async(req, res, next) => {
        try {
            const solicitud = await this.rechazarSolicitud.execute(Number(req.params.id));

            if (!solicitud) {
                return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            }

            res.json({ mensaje: 'Solicitud rechazada correctamente', solicitud: toResponseDto(solicitud) });
        } catch (error) {
            next(error);
        }
    };

    borrar = async(req, res, next) => {
        try {
            const solicitud = await this.eliminarSolicitud.execute(Number(req.params.id));

            if (!solicitud) {
                return res.status(404).json({ mensaje: 'Solicitud no encontrada' });
            }

            res.json({ mensaje: 'Solicitud eliminada correctamente', solicitud: toResponseDto(solicitud) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = SolicitudSacramentoController;

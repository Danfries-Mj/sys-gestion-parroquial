const { toResponseDto, toResponseDtoList } = require('../../application/mappers/movimiento-financiero.mapper');
const { toRegistrarMovimientoInput, toEditarMovimientoInput } = require('../dtos/finanzas-inputs');
const conContexto = require('../errors/con-contexto');
const { esSinPermiso } = require('../../domain/errors/sin-permiso');

// La falta de permisos sobre el fondo responde solo con su mensaje (como en el
// sistema original); el resto de reglas lleva el mensaje general de la operación.
const conContextoDeOperacion = (error, mensaje) => (esSinPermiso(error) ? error : conContexto(error, mensaje));

class MovimientoFinancieroController {
    constructor(listarMovimientos, obtenerMovimientoPorId, registrarMovimiento, actualizarMovimiento, eliminarMovimiento) {
        this.listarMovimientos = listarMovimientos;
        this.obtenerMovimientoPorId = obtenerMovimientoPorId;
        this.registrarMovimiento = registrarMovimiento;
        this.actualizarMovimiento = actualizarMovimiento;
        this.eliminarMovimiento = eliminarMovimiento;
    }

    listar = async(req, res, next) => {
        try {
            const movimientos = await this.listarMovimientos.execute({
                idFondo: req.query.id_fondo,
                tipo: req.query.tipo,
                fechaDesde: req.query.fecha_desde,
                fechaHasta: req.query.fecha_hasta
            }, req.usuario);

            res.json({
                mensaje: 'Listado de movimientos financieros',
                total: movimientos.length,
                movimientos: toResponseDtoList(movimientos)
            });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const movimiento = await this.obtenerMovimientoPorId.execute(Number(req.params.id));

            if (!movimiento) {
                return res.status(404).json({ mensaje: 'Movimiento financiero no encontrado' });
            }

            res.json({ mensaje: 'Movimiento financiero encontrado', movimiento: toResponseDto(movimiento) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const movimiento = await this.registrarMovimiento.execute(toRegistrarMovimientoInput(req.body), req.usuario);
            res.status(201).json({
                mensaje: 'Movimiento financiero registrado correctamente',
                movimiento: toResponseDto(movimiento)
            });
        } catch (error) {
            next(conContextoDeOperacion(error, 'Error al registrar movimiento financiero'));
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toEditarMovimientoInput(req.body);
            const movimiento = await this.actualizarMovimiento.execute(Number(req.params.id), datos, req.usuario);

            if (!movimiento) {
                return res.status(404).json({ mensaje: 'Movimiento financiero no encontrado' });
            }

            res.json({ mensaje: 'Movimiento financiero actualizado correctamente', movimiento: toResponseDto(movimiento) });
        } catch (error) {
            next(conContextoDeOperacion(error, 'Error al actualizar movimiento financiero'));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const movimiento = await this.eliminarMovimiento.execute(Number(req.params.id), req.usuario);

            if (!movimiento) {
                return res.status(404).json({ mensaje: 'Movimiento financiero no encontrado' });
            }

            res.json({ mensaje: 'Movimiento financiero eliminado correctamente', movimiento: toResponseDto(movimiento) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = MovimientoFinancieroController;

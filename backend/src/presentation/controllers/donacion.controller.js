const { toResponseDto, toResponseDtoList } = require('../../application/mappers/donacion.mapper');
const { toRegistrarDonacionInput } = require('../dtos/finanzas-inputs');

class DonacionController {
    constructor(listarDonaciones, obtenerDonacionPorId, registrarDonacion, aprobarDonacion, rechazarDonacion, eliminarDonacion) {
        this.listarDonaciones = listarDonaciones;
        this.obtenerDonacionPorId = obtenerDonacionPorId;
        this.registrarDonacion = registrarDonacion;
        this.aprobarDonacion = aprobarDonacion;
        this.rechazarDonacion = rechazarDonacion;
        this.eliminarDonacion = eliminarDonacion;
    }

    listar = async(req, res, next) => {
        try {
            const donaciones = await this.listarDonaciones.execute({ estado: req.query.estado }, req.usuario);
            res.json({ mensaje: 'Listado de donaciones', total: donaciones.length, donaciones: toResponseDtoList(donaciones) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const donacion = await this.obtenerDonacionPorId.execute(Number(req.params.id));

            if (!donacion) {
                return res.status(404).json({ mensaje: 'Donación no encontrada' });
            }

            res.json({ mensaje: 'Donación encontrada', donacion: toResponseDto(donacion) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const donacion = await this.registrarDonacion.execute(toRegistrarDonacionInput(req.body), req.usuario);
            res.status(201).json({
                mensaje: 'Donación registrada correctamente, queda pendiente de validación',
                donacion: toResponseDto(donacion)
            });
        } catch (error) {
            next(error);
        }
    };

    aprobar = (req, res, next) => this.revisar(this.aprobarDonacion, 'Donación aprobada correctamente', req, res, next);

    rechazar = (req, res, next) => this.revisar(this.rechazarDonacion, 'Donación rechazada correctamente', req, res, next);

    async revisar(casoDeUso, mensaje, req, res, next) {
        try {
            const donacion = await casoDeUso.execute(Number(req.params.id), req.usuario);

            if (!donacion) {
                return res.status(404).json({ mensaje: 'Donación no encontrada' });
            }

            res.json({ mensaje, donacion: toResponseDto(donacion) });
        } catch (error) {
            next(error);
        }
    }

    borrar = async(req, res, next) => {
        try {
            const donacion = await this.eliminarDonacion.execute(Number(req.params.id));

            if (!donacion) {
                return res.status(404).json({ mensaje: 'Donación no encontrada' });
            }

            res.json({ mensaje: 'Donación eliminada correctamente', donacion: toResponseDto(donacion) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = DonacionController;

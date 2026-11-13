const { toResponseDto, toResponseDtoList } = require('../../application/mappers/intencion-misa.mapper');
const { toRegistrarIntencionInput, toAsignarIntencionInput } = require('../dtos/intencion-misa-inputs');
const conContexto = require('../errors/con-contexto');

class IntencionMisaController {
    constructor(
        listarIntencionesMisa,
        obtenerIntencionMisaPorId,
        registrarIntencionMisa,
        asignarIntencionMisa,
        rechazarIntencionMisa,
        eliminarIntencionMisa
    ) {
        this.listarIntencionesMisa = listarIntencionesMisa;
        this.obtenerIntencionMisaPorId = obtenerIntencionMisaPorId;
        this.registrarIntencionMisa = registrarIntencionMisa;
        this.asignarIntencionMisa = asignarIntencionMisa;
        this.rechazarIntencionMisa = rechazarIntencionMisa;
        this.eliminarIntencionMisa = eliminarIntencionMisa;
    }

    listar = async(req, res, next) => {
        try {
            const intenciones = await this.listarIntencionesMisa.execute({ estado: req.query.estado }, req.usuario);

            res.json({
                mensaje: 'Listado de intenciones de misa',
                total: intenciones.length,
                intenciones: toResponseDtoList(intenciones)
            });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const intencion = await this.obtenerIntencionMisaPorId.execute(Number(req.params.id));

            if (!intencion) {
                return res.status(404).json({ mensaje: 'Intención de misa no encontrada' });
            }

            res.json({ mensaje: 'Intención de misa encontrada', intencion: toResponseDto(intencion) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const datos = toRegistrarIntencionInput(req.body);
            const intencion = await this.registrarIntencionMisa.execute(datos, req.usuario.id_usuario);

            res.status(201).json({ mensaje: 'Intención de misa enviada correctamente', intencion: toResponseDto(intencion) });
        } catch (error) {
            next(conContexto(error, 'Error al registrar intención de misa'));
        }
    };

    asignar = async(req, res, next) => {
        try {
            const { idEucaristia } = toAsignarIntencionInput(req.body);
            const intencion = await this.asignarIntencionMisa.execute(Number(req.params.id), idEucaristia);

            if (!intencion) {
                return res.status(404).json({ mensaje: 'Intención de misa no encontrada' });
            }

            res.json({ mensaje: 'Intención de misa asignada correctamente', intencion: toResponseDto(intencion) });
        } catch (error) {
            next(error);
        }
    };

    rechazar = async(req, res, next) => {
        try {
            const intencion = await this.rechazarIntencionMisa.execute(Number(req.params.id));

            if (!intencion) {
                return res.status(404).json({ mensaje: 'Intención de misa no encontrada' });
            }

            res.json({ mensaje: 'Intención de misa rechazada correctamente', intencion: toResponseDto(intencion) });
        } catch (error) {
            next(error);
        }
    };

    borrar = async(req, res, next) => {
        try {
            const intencion = await this.eliminarIntencionMisa.execute(Number(req.params.id));

            if (!intencion) {
                return res.status(404).json({ mensaje: 'Intención de misa no encontrada' });
            }

            res.json({ mensaje: 'Intención de misa eliminada correctamente', intencion: toResponseDto(intencion) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = IntencionMisaController;

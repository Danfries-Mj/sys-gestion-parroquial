const { toResponseDto, toResponseDtoList } = require('../../application/mappers/beneficiario-solicitud.mapper');
const { toRegistrarBeneficiarioInput } = require('../dtos/sacramentos-inputs');
const conContexto = require('../errors/con-contexto');

class BeneficiarioSolicitudController {
    constructor(listarBeneficiariosSolicitud, registrarBeneficiarioSolicitud, eliminarBeneficiarioSolicitud) {
        this.listarBeneficiariosSolicitud = listarBeneficiariosSolicitud;
        this.registrarBeneficiarioSolicitud = registrarBeneficiarioSolicitud;
        this.eliminarBeneficiarioSolicitud = eliminarBeneficiarioSolicitud;
    }

    listarPorSolicitud = async(req, res, next) => {
        try {
            const beneficiarios = await this.listarBeneficiariosSolicitud.execute(Number(req.params.idSolicitud));

            res.json({
                mensaje: 'Listado de beneficiarios de la solicitud',
                total: beneficiarios.length,
                beneficiarios: toResponseDtoList(beneficiarios)
            });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const beneficiario = await this.registrarBeneficiarioSolicitud.execute(toRegistrarBeneficiarioInput(req.body));
            res.status(201).json({ mensaje: 'Beneficiario registrado correctamente', beneficiario: toResponseDto(beneficiario) });
        } catch (error) {
            next(conContexto(error, error.message));
        }
    };

    borrar = async(req, res, next) => {
        try {
            const beneficiario = await this.eliminarBeneficiarioSolicitud.execute(Number(req.params.id));

            if (!beneficiario) {
                return res.status(404).json({ mensaje: 'Beneficiario no encontrado' });
            }

            res.json({ mensaje: 'Beneficiario eliminado correctamente', beneficiario: toResponseDto(beneficiario) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = BeneficiarioSolicitudController;

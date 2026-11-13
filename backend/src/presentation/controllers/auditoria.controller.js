const { toResponseDto, toResponseDtoList } = require('../../application/mappers/registro-auditoria.mapper');

class AuditoriaController {
    constructor(listarAuditoria, obtenerRegistroAuditoriaPorId) {
        this.listarAuditoria = listarAuditoria;
        this.obtenerRegistroAuditoriaPorId = obtenerRegistroAuditoriaPorId;
    }

    listar = async(req, res, next) => {
        try {
            const auditoria = await this.listarAuditoria.execute({
                tablaAfectada: req.query.tabla_afectada,
                idUsuario: req.query.id_usuario
            });

            res.json({ mensaje: 'Listado de auditoría', total: auditoria.length, auditoria: toResponseDtoList(auditoria) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const registro = await this.obtenerRegistroAuditoriaPorId.execute(Number(req.params.id));

            if (!registro) {
                return res.status(404).json({ mensaje: 'Registro de auditoría no encontrado' });
            }

            res.json({ mensaje: 'Registro de auditoría encontrado', registro: toResponseDto(registro) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = AuditoriaController;

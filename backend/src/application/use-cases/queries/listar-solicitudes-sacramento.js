const SolicitudSacramentoSpecification = require('../../../domain/specifications/solicitud-sacramento-specification');
const { SACRAMENTOS_SACERDOTE, SACRAMENTOS_CATEQUISTA } = require('../../../domain/rules/sacramentos');

class ListarSolicitudesSacramento {
    constructor(solicitudSacramentoRepository) {
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
    }

    /**
     * El Laico ve sus solicitudes; el Sacerdote, las de Bautizo y Matrimonio; el
     * Catequista, las de catequesis de su capilla.
     */
    execute(filtros, usuarioActual) {
        const specification = new SolicitudSacramentoSpecification({
            sacramento: filtros.sacramento,
            estado: filtros.estado
        });

        if (usuarioActual.rol === 'Laico') {
            specification.idUsuario = usuarioActual.id_usuario;
        } else if (usuarioActual.rol === 'Sacerdote') {
            specification.sacramentos = SACRAMENTOS_SACERDOTE;
        } else if (usuarioActual.rol === 'Catequista') {
            specification.sacramentos = SACRAMENTOS_CATEQUISTA;
            specification.idCapilla = usuarioActual.id_capilla;
        }

        return this.solicitudSacramentoRepository.buscar(specification);
    }
}

module.exports = ListarSolicitudesSacramento;

const { validarSacramento } = require('../../../domain/rules/sacramentos');

class VerificarSolicitudDuplicada {
    constructor(solicitudSacramentoRepository) {
        this.solicitudSacramentoRepository = solicitudSacramentoRepository;
    }

    execute(cedula, sacramento) {
        validarSacramento(sacramento);
        return this.solicitudSacramentoRepository.existeAtendidaPorCedula(cedula, sacramento);
    }
}

module.exports = VerificarSolicitudDuplicada;

/**
 * Puerto de salida de beneficiarios de una solicitud de sacramento.
 */
class BeneficiarioSolicitudRepository {
    async listarPorSolicitud(_idSolicitud) {
        throw new Error('BeneficiarioSolicitudRepository.listarPorSolicitud debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('BeneficiarioSolicitudRepository.crear debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('BeneficiarioSolicitudRepository.eliminar debe ser implementado');
    }
}

module.exports = BeneficiarioSolicitudRepository;

/**
 * Puerto de salida de certificados.
 */
class CertificadoRepository {
    async buscar(_specification) {
        throw new Error('CertificadoRepository.buscar debe ser implementado');
    }

    async buscarPorId(_id) {
        throw new Error('CertificadoRepository.buscarPorId debe ser implementado');
    }

    async buscarEmitido(_idPersona, _tipo) {
        throw new Error('CertificadoRepository.buscarEmitido debe ser implementado');
    }

    async crear(_datos) {
        throw new Error('CertificadoRepository.crear debe ser implementado');
    }

    async emitir(_id, _datos) {
        throw new Error('CertificadoRepository.emitir debe ser implementado');
    }

    async rechazar(_id) {
        throw new Error('CertificadoRepository.rechazar debe ser implementado');
    }

    async eliminar(_id) {
        throw new Error('CertificadoRepository.eliminar debe ser implementado');
    }
}

module.exports = CertificadoRepository;

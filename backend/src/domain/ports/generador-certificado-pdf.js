/**
 * Puerto para generar el PDF oficial de un certificado (data URI base64).
 */
class GeneradorCertificadoPdf {
    async generar(_datos) {
        throw new Error('GeneradorCertificadoPdf.generar debe ser implementado');
    }
}

module.exports = GeneradorCertificadoPdf;

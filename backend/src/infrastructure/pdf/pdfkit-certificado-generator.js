const GeneradorCertificadoPdf = require('../../domain/ports/generador-certificado-pdf');
const { generarCertificadoPdfDataUri } = require('./certificado-pdf');

/** Adaptador PDFKit con el diseño oficial de la parroquia. */
class PdfkitCertificadoGenerator extends GeneradorCertificadoPdf {
    async generar(datos) {
        return generarCertificadoPdfDataUri(datos);
    }
}

module.exports = PdfkitCertificadoGenerator;

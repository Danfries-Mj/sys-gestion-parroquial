const ErrorDuplicado = require('../../../domain/errors/error-duplicado');
const ErrorNegocio = require('../../../domain/errors/error-negocio');

/**
 * Genera el cierre mensual. El alcance sale siempre del usuario autenticado: el
 * Tesorero de capilla cierra solo su capilla; el general y el Sacerdote, la parroquia.
 *
 * Un mes en curso o futuro es una regla de negocio (400); un período que ya
 * tiene cierre es un duplicado (409).
 */
class GenerarCierreMes {
    constructor(cierreMesRepository, reloj = () => new Date()) {
        this.cierreMesRepository = cierreMesRepository;
        this.reloj = reloj;
    }

    async execute(datos, usuarioActual) {
        const hoy = this.reloj();
        const mesActual = hoy.getMonth() + 1;
        const anioActual = hoy.getFullYear();
        const mes = Number(datos.mes);
        const anio = Number(datos.anio);

        if (anio > anioActual || (anio === anioActual && mes >= mesActual)) {
            throw new ErrorNegocio('No se puede cerrar un mes que todavía está en curso o que no ha comenzado.');
        }

        const idCapilla = usuarioActual.rol === 'Tesorero' ? (usuarioActual.id_capilla ?? null) : null;

        const existente = await this.cierreMesRepository.buscarPorPeriodo(mes, anio, idCapilla);
        if (existente) {
            throw new ErrorDuplicado(`Ya existe un cierre registrado para ${mes}/${anio}`);
        }

        const totales = await this.cierreMesRepository.calcularTotales(mes, anio, idCapilla);

        return this.cierreMesRepository.crear({
            mes,
            anio,
            totalIngresos: totales.totalIngresos,
            totalEgresos: totales.totalEgresos,
            generadoPor: usuarioActual.id_usuario,
            idCapilla
        });
    }
}

module.exports = GenerarCierreMes;

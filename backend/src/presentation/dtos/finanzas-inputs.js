const validarEsquema = require('../validation/validar-esquema');

const esquemaFondo = (campos) => Object.freeze({
    campos,
    obligatorios: ['nombre'],
    mensajeObligatorios: 'El nombre es obligatorio'
});

const CAMPOS_MOVIMIENTO = ['tipo', 'categoria', 'descripcion', 'id_fondo', 'monto', 'fecha', 'justificacion'];

// monto se comprueba contra undefined (como el original): 0 es un valor presente
// que luego rechaza la regla de monto mayor a cero.
const reglaObligatoriosMovimiento = Object.freeze({
    campo: 'tipo',
    valida: (d) => Boolean(d.tipo && d.id_fondo && d.monto !== undefined && d.fecha),
    mensaje: 'Los campos tipo, id_fondo, monto y fecha son obligatorios'
});

const esquemaRegistrarMovimiento = Object.freeze({
    campos: CAMPOS_MOVIMIENTO,
    obligatorios: [],
    reglas: [reglaObligatoriosMovimiento, {
        campo: 'monto',
        valida: (d) => Number(d.monto) > 0,
        mensaje: 'El monto debe ser mayor a cero'
    }]
});

const esquemaEditarMovimiento = Object.freeze({
    campos: CAMPOS_MOVIMIENTO,
    obligatorios: [],
    reglas: [reglaObligatoriosMovimiento]
});

const esquemaCierre = Object.freeze({
    campos: ['mes', 'anio'],
    obligatorios: ['mes', 'anio'],
    mensajeObligatorios: 'Los campos mes y anio son obligatorios'
});

const esquemaDonacion = Object.freeze({
    campos: ['id_capilla', 'fecha', 'monto', 'id_documento', 'id_fondo'],
    obligatorios: [],
    reglas: [{
        campo: 'fecha',
        valida: (d) => Boolean(d.fecha && d.monto !== undefined),
        mensaje: 'Los campos fecha y monto son obligatorios'
    }, {
        campo: 'id_documento',
        valida: (d) => Boolean(d.id_documento),
        mensaje: 'La foto del comprobante es obligatoria'
    }, {
        campo: 'monto',
        valida: (d) => Number(d.monto) >= 5,
        mensaje: 'El monto mínimo de donación es $5.00'
    }]
});

function toCrearFondoInput(body) {
    const datos = validarEsquema(body, esquemaFondo(['nombre', 'descripcion', 'saldo_actual', 'id_capilla']));
    return Object.freeze({
        nombre: datos.nombre,
        descripcion: datos.descripcion,
        saldoActual: datos.saldo_actual,
        idCapilla: datos.id_capilla
    });
}

function toEditarFondoInput(body) {
    const datos = validarEsquema(body, esquemaFondo(['nombre', 'descripcion', 'id_capilla']));
    return Object.freeze({ nombre: datos.nombre, descripcion: datos.descripcion, idCapilla: datos.id_capilla });
}

const toMovimiento = (datos) => Object.freeze({
    tipo: datos.tipo,
    categoria: datos.categoria,
    descripcion: datos.descripcion,
    idFondo: datos.id_fondo,
    monto: datos.monto,
    fecha: datos.fecha,
    justificacion: datos.justificacion
});

function toRegistrarMovimientoInput(body) {
    return toMovimiento(validarEsquema(body, esquemaRegistrarMovimiento));
}

function toEditarMovimientoInput(body) {
    return toMovimiento(validarEsquema(body, esquemaEditarMovimiento));
}

function toGenerarCierreInput(body) {
    return validarEsquema(body, esquemaCierre);
}

function toRegistrarDonacionInput(body) {
    const datos = validarEsquema(body, esquemaDonacion);
    return Object.freeze({
        idCapilla: datos.id_capilla,
        fecha: datos.fecha,
        monto: datos.monto,
        idDocumento: datos.id_documento,
        idFondo: datos.id_fondo
    });
}

module.exports = {
    toCrearFondoInput,
    toEditarFondoInput,
    toRegistrarMovimientoInput,
    toEditarMovimientoInput,
    toGenerarCierreInput,
    toRegistrarDonacionInput
};

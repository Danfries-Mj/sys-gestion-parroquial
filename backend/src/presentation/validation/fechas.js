/**
 * Utilidades de fecha usadas por las validaciones de entrada. Reproducen las
 * comprobaciones que el sistema original hacía en los controladores, con la
 * hora local del servidor.
 */
function hoySinHora() {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    return hoy;
}

/** 'YYYY-MM-DD' -> Date a medianoche local. */
function fechaLocal(fecha) {
    return new Date(fecha + 'T00:00:00');
}

function esAnteriorAHoy(fecha) {
    return fechaLocal(fecha) < hoySinHora();
}

function esHoy(fecha) {
    return fechaLocal(fecha).getTime() === hoySinHora().getTime();
}

function esFutura(fecha) {
    return fechaLocal(fecha) > hoySinHora();
}

/** true si la hora 'HH:MM' ya pasó o es la hora actual. */
function horaYaPaso(hora) {
    const ahora = new Date();
    const horaActual = `${String(ahora.getHours()).padStart(2, '0')}:${String(ahora.getMinutes()).padStart(2, '0')}`;
    return hora <= horaActual;
}

module.exports = { esAnteriorAHoy, esHoy, esFutura, horaYaPaso };

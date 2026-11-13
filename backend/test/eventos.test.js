'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Evento = require('../src/domain/entities/evento');
const Eucaristia = require('../src/domain/entities/eucaristia');
const { esSinPermiso } = require('../src/domain/errors/sin-permiso');
const ErrorDuplicado = require('../src/domain/errors/error-duplicado');
const CrearEvento = require('../src/application/use-cases/commands/crear-evento');
const ActualizarEvento = require('../src/application/use-cases/commands/actualizar-evento');
const CrearEucaristia = require('../src/application/use-cases/commands/crear-eucaristia');
const { toCrearEventoInput } = require('../src/presentation/dtos/evento-inputs');
const { toEucaristiaInput } = require('../src/presentation/dtos/eucaristia-inputs');

/**
 * Unidad de trabajo falsa: simula commit/rollback copiando el estado antes de
 * ejecutar el trabajo y restaurándolo si falla.
 */
class FakeEventosTransaction {
    constructor() {
        this.eventos = [];
        this.eucaristias = [];
        this.bloqueos = [];
    }

    async run(trabajo) {
        const copia = { eventos: [...this.eventos], eucaristias: [...this.eucaristias] };
        const eventoRepository = {
            buscarPorIdParaActualizar: async(id) => {
                this.bloqueos.push(`evento:${id}`);
                return this.eventos.find((e) => e.idEvento === id) || null;
            },
            buscarEucaristiaDuplicada: async(fecha, hora, idExcluir) => this.eventos.find((e) =>
                e.categoria === 'Eucaristia' && e.fecha === fecha && e.horaInicio === hora && e.idEvento !== idExcluir) || null,
            crear: async(datos) => {
                const evento = new Evento({ idEvento: this.eventos.length + 1, ...datos });
                this.eventos.push(evento);
                return evento;
            },
            actualizar: async(id, datos) => {
                const evento = new Evento({ idEvento: id, ...datos });
                this.eventos = this.eventos.map((e) => (e.idEvento === id ? evento : e));
                return evento;
            }
        };
        const eucaristiaRepository = {
            buscarPorIdEventoParaActualizar: async(idEvento) => {
                this.bloqueos.push(`eucaristia-evento:${idEvento}`);
                return this.eucaristias.find((e) => e.idEvento === idEvento) || null;
            },
            crear: async(datos) => {
                if (!datos.horaInicio) throw new Error('hora_inicio no puede ser nula');
                const eucaristia = new Eucaristia({ idEucaristia: this.eucaristias.length + 1, ...datos });
                this.eucaristias.push(eucaristia);
                return eucaristia;
            },
            eliminar: async(id) => {
                this.eucaristias = this.eucaristias.filter((e) => e.idEucaristia !== id);
            }
        };
        try {
            return await trabajo({ eventoRepository, eucaristiaRepository });
        } catch (error) {
            this.eventos = copia.eventos;
            this.eucaristias = copia.eucaristias;
            throw error;
        }
    }
}

const sacerdote = { id_usuario: 1, rol: 'Sacerdote', id_capilla: null };
const coordinador1 = { id_usuario: 3, rol: 'Coordinador', id_capilla: 1 };
const sinLog = () => {};
const base = { nombre: 'Misa', tipoAmbito: 'Capilla', idCapilla: 1, fecha: '2030-01-13', horaInicio: '10:00', horaFin: '11:00' };

test('crear un evento de categoría Eucaristia crea su eucaristía en la misma transacción', async() => {
    const tx = new FakeEventosTransaction();
    const caso = new CrearEvento(tx, { buscarPorId: async() => null }, async() => {}, sinLog);

    const evento = await caso.execute({ ...base, categoria: 'Eucaristia' }, sacerdote);

    assert.equal(tx.eventos.length, 1);
    assert.equal(tx.eucaristias.length, 1);
    assert.equal(tx.eucaristias[0].idEvento, evento.idEvento);
    assert.equal(tx.eucaristias[0].diaSemana, 'Domingo');
});

test('si falla la eucaristía se deshace también el evento (rollback)', async() => {
    const tx = new FakeEventosTransaction();
    const caso = new CrearEvento(tx, { buscarPorId: async() => null }, async() => {}, sinLog);

    await assert.rejects(() => caso.execute({ ...base, categoria: 'Eucaristia', horaInicio: undefined }, sacerdote));
    assert.equal(tx.eventos.length, 0);
    assert.equal(tx.eucaristias.length, 0);
});

test('reglas: alcance del coordinador (403) y eucaristía duplicada (409)', async() => {
    const tx = new FakeEventosTransaction();
    const crear = new CrearEvento(tx, { buscarPorId: async() => ({ nombre: 'Capilla 1' }) }, async() => {}, sinLog);

    await assert.rejects(() => crear.execute({ ...base, idCapilla: 2 }, coordinador1),
        (error) => esSinPermiso(error) && error.status === 400);

    await crear.execute({ ...base, categoria: 'Eucaristia' }, sacerdote);
    await assert.rejects(() => crear.execute({ ...base, categoria: 'Eucaristia', idCapilla: 2 }, sacerdote),
        (error) => error instanceof ErrorDuplicado && error.status === 409);
});

test('actualizar bloquea el evento y la eucaristía antes de validar y escribir', async() => {
    const tx = new FakeEventosTransaction();
    const crear = new CrearEvento(tx, { buscarPorId: async() => null }, async() => {}, sinLog);
    const actualizar = new ActualizarEvento(tx, sinLog);
    const evento = await crear.execute({ ...base, categoria: 'Eucaristia' }, sacerdote);
    tx.bloqueos = [];

    await actualizar.execute(evento.idEvento, { ...base, categoria: 'Evento' }, sacerdote);

    assert.deepEqual(tx.bloqueos, [`evento:${evento.idEvento}`, `eucaristia-evento:${evento.idEvento}`]);
    assert.equal(tx.eucaristias.length, 0);
    assert.equal(await actualizar.execute(999, base, sacerdote), null);
});

test('crear eucaristía rechaza un horario duplicado y aplica el estado por defecto', async() => {
    const guardadas = [];
    const repo = {
        buscarDuplicada: async(capilla, dia, hora) => guardadas.find((e) => e.idCapilla === capilla && e.diaSemana === dia && e.horaInicio === hora),
        crear: async(datos) => { guardadas.push(datos); return datos; }
    };
    const caso = new CrearEucaristia(repo);
    const datos = { idCapilla: 1, diaSemana: 'Domingo', fecha: '2030-01-06', horaInicio: '07:00', horaFin: '08:00' };

    assert.equal((await caso.execute(datos)).estado, 'Programada');
    await assert.rejects(() => caso.execute(datos), ErrorDuplicado);
});

test('validación de entrada de eventos y eucaristías con los mensajes originales', () => {
    const ev = { nombre: 'X', tipo_ambito: 'Capilla', fecha: '2030-01-01' };
    assert.equal(toCrearEventoInput(ev).estado, 'Proximo');
    assert.throws(() => toCrearEventoInput({ ...ev, estado: 'Cancelado' }),
        (e) => e.details[0].message === 'El estado del evento debe ser Proximo o Realizado');
    assert.throws(() => toCrearEventoInput({ ...ev, fecha: '2020-01-01' }),
        (e) => e.details[0].message === 'La fecha del evento no puede ser anterior a la fecha actual');
    assert.equal(toCrearEventoInput({ ...ev, fecha: '2020-01-01', estado: 'Realizado' }).estado, 'Realizado');

    const misa = { id_capilla: 1, dia_semana: 'Domingo', fecha: '2030-01-06', hora_inicio: '07:00', hora_fin: '08:00' };
    assert.throws(() => toEucaristiaInput({ ...misa, estado: 'Realizada' }),
        (e) => e.details[0].message === 'No se puede marcar como Realizada una misa cuya fecha u hora todavía no ha ocurrido');
    assert.throws(() => toEucaristiaInput({ ...misa, hora_fin: '06:00' }),
        (e) => e.details[0].message === 'La hora de inicio debe ser anterior a la hora de fin');
});

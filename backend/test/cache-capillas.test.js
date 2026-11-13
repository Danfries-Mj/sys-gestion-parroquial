'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Capilla = require('../src/domain/entities/capilla');
const MemoryCache = require('../src/infrastructure/cache/memory-cache');
const ListarCapillas = require('../src/application/use-cases/queries/listar-capillas');
const ObtenerCapillaPorId = require('../src/application/use-cases/queries/obtener-capilla-por-id');
const ActualizarCapilla = require('../src/application/use-cases/commands/actualizar-capilla');
const CrearCapilla = require('../src/application/use-cases/commands/crear-capilla');

/** Repositorio falso que cuenta las consultas a la "base". */
function repositorioFalso() {
    const filas = new Map([[1, { idCapilla: 1, nombre: 'Virgen del Rosario', activa: true }]]);
    const repo = {
        consultas: 0,
        listar: async() => { repo.consultas++; return [...filas.values()].map((f) => new Capilla(f)); },
        buscarPorId: async(id) => { repo.consultas++; return filas.has(id) ? new Capilla(filas.get(id)) : null; },
        actualizar: async(id, datos) => {
            if (!filas.has(id)) return null;
            filas.set(id, { ...filas.get(id), ...datos });
            return new Capilla(filas.get(id));
        },
        crear: async() => { throw new Error('fallo de la base'); }
    };
    return repo;
}

const registro = () => {
    const eventos = [];
    const log = (evento) => eventos.push(evento);
    log.eventos = eventos;
    return log;
};

test('cache-aside: el primer GET consulta la base y el segundo sale de la caché como entidad', async() => {
    const repo = repositorioFalso();
    const log = registro();
    const caso = new ObtenerCapillaPorId(repo, new MemoryCache(), log);

    const primera = await caso.execute(1);
    const segunda = await caso.execute(1);

    assert.equal(repo.consultas, 1);
    assert.deepEqual(log.eventos, ['cache_miss', 'cache_hit']);
    assert.ok(segunda instanceof Capilla);
    assert.ok(Object.isFrozen(segunda));
    assert.deepEqual(segunda, primera);
});

test('una capilla inexistente no se guarda en la caché', async() => {
    const repo = repositorioFalso();
    const caso = new ObtenerCapillaPorId(repo, new MemoryCache(), () => {});

    assert.equal(await caso.execute(99), null);
    assert.equal(await caso.execute(99), null);
    assert.equal(repo.consultas, 2);
});

test('editar invalida la lista y la capilla: la siguiente lectura trae el dato nuevo', async() => {
    const repo = repositorioFalso();
    const cache = new MemoryCache();
    const log = registro();
    const listar = new ListarCapillas(repo, cache, log);
    const obtener = new ObtenerCapillaPorId(repo, cache, log);

    await listar.execute();
    await obtener.execute(1);
    await new ActualizarCapilla(repo, cache, log).execute(1, { nombre: 'Renombrada' });

    assert.equal((await listar.execute())[0].nombre, 'Renombrada');
    assert.equal((await obtener.execute(1)).nombre, 'Renombrada');
    assert.ok(log.eventos.includes('cache_invalidated'));
});

test('si la escritura falla no se invalida: la copia sigue siendo el dato vigente', async() => {
    const repo = repositorioFalso();
    const cache = new MemoryCache();
    const log = registro();
    await new ListarCapillas(repo, cache, log).execute();

    await assert.rejects(new CrearCapilla(repo, cache, log).execute({ nombre: 'X' }), /fallo de la base/);
    assert.equal(log.eventos.includes('cache_invalidated'), false);
    assert.notEqual(await cache.get('sys:capillas'), null);
});

test('si la caché falla al invalidar, la escritura ya hecha se conserva', async() => {
    const repo = repositorioFalso();
    const log = registro();
    const cacheRota = { remove: async() => { throw new Error('caché caída'); } };

    const capilla = await new ActualizarCapilla(repo, cacheRota, log).execute(1, { nombre: 'Nueva' });

    assert.equal(capilla.nombre, 'Nueva');
    assert.deepEqual(log.eventos, ['cache_invalidation_failed_after_write']);
});

test('MemoryCache descarta la copia cuando vence el TTL', async(t) => {
    const cache = new MemoryCache();
    let ahora = 1_000_000;
    t.mock.method(Date, 'now', () => ahora);

    await cache.set('k', { a: 1 }, 60);
    assert.deepEqual(await cache.get('k'), { a: 1 });

    ahora += 60_000;
    assert.equal(await cache.get('k'), null);
});

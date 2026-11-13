'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const TypeOrmEventosTransaction = require('../src/infrastructure/transactions/typeorm-eventos-transaction');
const { TypeOrmEventoRepository, adaptarManager } = require('../src/infrastructure/repositories/typeorm-evento-repository');
const Evento = require('../src/domain/entities/evento');

/** EntityManager falso: registra las consultas y la lectura con bloqueo. */
function managerFalso() {
    const manager = {
        consultas: [],
        lecturas: [],
        queryRunner: {
            query: async(sql, valores, estructurado) => {
                manager.consultas.push({ sql, valores, estructurado });
                return { records: [{ id_eucaristia: 7, id_evento: 5, nombre: 'Bingo', tipo_ambito: 'Capilla', id_capilla: 1 }] };
            }
        },
        getRepository: (nombre) => ({
            findOne: async(opciones) => {
                manager.lecturas.push({ nombre, ...opciones });
                return { idEvento: 5, nombre: 'Bingo', tipoAmbito: 'Capilla', idCapilla: 1, fecha: '2031-03-03' };
            }
        })
    };
    return manager;
}

/** DataSource falso con la semántica de dataSource.transaction: rollback si el trabajo lanza. */
function dataSourceFalso(manager) {
    const ds = {
        resultados: [],
        transaction: async(trabajo) => {
            try {
                const resultado = await trabajo(manager);
                ds.resultados.push('COMMIT');
                return resultado;
            } catch (error) {
                ds.resultados.push('ROLLBACK');
                throw error;
            }
        }
    };
    return ds;
}

test('la lectura para actualizar usa el EntitySchema con bloqueo pesimista y devuelve la entidad de dominio', async() => {
    const manager = managerFalso();
    const repo = new TypeOrmEventoRepository(manager);

    const evento = await repo.buscarPorIdParaActualizar('5');

    assert.deepEqual(manager.lecturas, [{ nombre: 'EventoRecord', where: { idEvento: 5 }, lock: { mode: 'pessimistic_write' } }]);
    assert.ok(evento instanceof Evento);
    assert.equal(evento.idCapilla, 1);
});

test('las demás consultas del repositorio corren en el QueryRunner de la transacción', async() => {
    const manager = managerFalso();
    const { rows } = await adaptarManager(manager).query('SELECT 1', [1]);

    assert.equal(rows[0].id_evento, 5);
    assert.deepEqual(manager.consultas, [{ sql: 'SELECT 1', valores: [1], estructurado: true }]);
});

test('la unidad de trabajo confirma si el trabajo termina y entrega los dos repositorios del mismo manager', async() => {
    const manager = managerFalso();
    const ds = dataSourceFalso(manager);
    const tx = new TypeOrmEventosTransaction(ds);

    const resultado = await tx.run(async({ eventoRepository, eucaristiaRepository }) => {
        assert.ok(eventoRepository instanceof TypeOrmEventoRepository);
        await eucaristiaRepository.buscarPorIdEventoParaActualizar(5);
        return 'ok';
    });

    assert.equal(resultado, 'ok');
    assert.deepEqual(ds.resultados, ['COMMIT']);
    assert.match(manager.consultas[0].sql, /FOR UPDATE/);
});

test('la unidad de trabajo revierte y propaga el error si una escritura falla', async() => {
    const ds = dataSourceFalso(managerFalso());
    const tx = new TypeOrmEventosTransaction(ds);

    await assert.rejects(tx.run(async() => { throw new Error('fallo al crear la eucaristía'); }), /fallo al crear/);
    assert.deepEqual(ds.resultados, ['ROLLBACK']);
});

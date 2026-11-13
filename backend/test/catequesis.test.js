'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const InscritoCatequesis = require('../src/domain/entities/inscrito-catequesis');
const Persona = require('../src/domain/entities/persona');
const ErrorNegocio = require('../src/domain/errors/error-negocio');
const { traducirErrorPostgres } = require('../src/infrastructure/database/errores-postgres');
const ActualizarInscritoCatequesis = require('../src/application/use-cases/commands/actualizar-inscrito-catequesis');
const RegistrarInscritoCatequesis = require('../src/application/use-cases/commands/registrar-inscrito-catequesis');
const RegistrarInscripcionCatequesis = require('../src/application/use-cases/commands/registrar-inscripcion-catequesis');
const { toRegistrarInscripcionInput } = require('../src/presentation/dtos/catequesis-inputs');

const inscrito = (datos) => new InscritoCatequesis({
    idInscrito: 1, cedula: '0710000001', nombres: 'Rosa', nivel: 'Primera Comunion', idCapilla: 1,
    estado: 'Pendiente', comprobante: 'C-1', ...datos
});
const persona = new Persona({ idPersona: 9, cedula: '0710000001', nombres: 'Rosa', apellidos: 'Paz' });
const sinLog = () => {};

/** Unidad de trabajo falsa con rollback del inscrito y del historial. */
function crearTransaccion(inicial, { fallarHistorial = false } = {}) {
    const estado = { inscrito: inicial, historial: [], bloqueos: 0 };
    return {
        estado,
        async run(trabajo) {
            const copia = { inscrito: estado.inscrito, historial: [...estado.historial] };
            try {
                return await trabajo({
                    inscritoRepository: {
                        buscarPorIdParaActualizar: async() => { estado.bloqueos++; return estado.inscrito; },
                        actualizar: async(id, datos) => {
                            estado.inscrito = inscrito({ ...estado.inscrito, estado: datos.estado, idCatequista: datos.idCatequista });
                            return estado.inscrito;
                        }
                    },
                    historialInscritoRepository: {
                        crear: async(datos) => {
                            if (fallarHistorial) throw new Error('fallo al escribir historial');
                            estado.historial.push(datos);
                        }
                    }
                });
            } catch (error) {
                estado.inscrito = copia.inscrito;
                estado.historial = copia.historial;
                throw error;
            }
        }
    };
}

const sinCertificados = { buscarEmitido: async() => null };
const personas = { buscarPorCedula: async() => persona };

test('cambiar el estado bloquea el inscrito y registra el historial con el estado anterior', async() => {
    const tx = crearTransaccion(inscrito({}));
    const caso = new ActualizarInscritoCatequesis(tx, personas, sinCertificados, sinLog);

    await caso.execute(1, { estado: 'Activo', nota: 'Revisado' });

    assert.equal(tx.estado.bloqueos, 1);
    assert.deepEqual(tx.estado.historial, [{
        idInscrito: 1, comprobante: 'C-1', estadoAnterior: 'Pendiente', estadoNuevo: 'Activo', nota: 'Revisado'
    }]);

    await caso.execute(1, { estado: 'Activo' });
    assert.equal(tx.estado.historial.length, 1, 'sin cambio de estado no hay historial');
});

test('si falla el historial se deshace también el cambio de estado (rollback)', async() => {
    const tx = crearTransaccion(inscrito({}), { fallarHistorial: true });
    const caso = new ActualizarInscritoCatequesis(tx, personas, sinCertificados, sinLog);

    await assert.rejects(() => caso.execute(1, { estado: 'Activo' }));
    assert.equal(tx.estado.inscrito.estado, 'Pendiente');
    assert.equal(tx.estado.historial.length, 0);
});

test('un inscrito Finalizado con certificado emitido no se puede editar', async() => {
    const tx = crearTransaccion(inscrito({ estado: 'Finalizado' }));
    const conCertificado = { buscarEmitido: async() => ({ id_certificado: 1 }) };
    const caso = new ActualizarInscritoCatequesis(tx, personas, conCertificado, sinLog);

    await assert.rejects(() => caso.execute(1, { estado: 'Activo' }), ErrorNegocio);
});

test('registrar inscrito: nivel inválido, certificado del nivel y prerrequisitos al nacer Activo', async() => {
    const creados = [];
    const repo = { crear: async(datos) => { creados.push(datos); return datos; } };
    const base = { cedula: '0710000001', nombres: 'Rosa', nivel: 'Primera Comunion', idCapilla: 1, fechaInscripcion: '2026-11-01' };

    await assert.rejects(() => new RegistrarInscritoCatequesis(repo, personas, sinCertificados).execute({ ...base, nivel: 'Bautismo' }),
        (e) => e.message.startsWith('Nivel inválido'));
    await assert.rejects(() => new RegistrarInscritoCatequesis(repo, personas, { buscarEmitido: async(_p, tipo) => tipo === 'Primera Comunion' }).execute(base),
        (e) => e.message.includes('ya tiene el certificado de Primera Comunion'));
    await assert.rejects(() => new RegistrarInscritoCatequesis(repo, personas, sinCertificados).execute({ ...base, estado: 'Activo' }),
        (e) => e.message === 'Falta certificados pendientes de subir');

    const creado = await new RegistrarInscritoCatequesis(repo, personas, sinCertificados).execute(base);
    assert.equal(creado.estado, 'Pendiente');
    assert.equal(creado.monto, 5.00);
});

test('inscripción: el Laico usa su propio id y la aprobada vigente impide otra', async() => {
    const entrada = toRegistrarInscripcionInput({ nivel: 'Confirmacion', id_capilla: 1, id_documento: 3, id_laico: 99 }, { rol: 'Laico', id_usuario: 2 });
    assert.equal(entrada.idLaico, 2);
    assert.throws(() => toRegistrarInscripcionInput({ nivel: 'Confirmacion', id_capilla: 1, id_documento: 3 }, { rol: 'Catequista', id_usuario: 7 }),
        (e) => e.details[0].message.startsWith('El campo id_laico es obligatorio'));

    const caso = new RegistrarInscripcionCatequesis({ existeAprobada: async() => true }, {}, sinCertificados);
    await assert.rejects(() => caso.execute(entrada), (e) => e.message.startsWith('Ya tienes una inscripción de Confirmacion aprobada'));
});

test('los rechazos de reglas de la base (RAISE EXCEPTION) se traducen a ErrorNegocio', () => {
    const traducido = traducirErrorPostgres(Object.assign(new Error('El catequista no pertenece a la capilla de este inscrito'), { code: 'P0001' }));
    assert.ok(traducido instanceof ErrorNegocio);
    assert.equal(traducido.message, 'El catequista no pertenece a la capilla de este inscrito');

    const otro = Object.assign(new Error('violación de clave foránea'), { code: '23503' });
    assert.equal(traducirErrorPostgres(otro), otro);
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Persona = require('../src/domain/entities/persona');
const Capilla = require('../src/domain/entities/capilla');
const ErrorNegocio = require('../src/domain/errors/error-negocio');
const InputError = require('../src/presentation/errors/input-error');
const FakePersonaRepository = require('../src/infrastructure/repositories/fake-persona-repository');
const RegistrarPersona = require('../src/application/use-cases/commands/registrar-persona');
const ActualizarCapilla = require('../src/application/use-cases/commands/actualizar-capilla');
const { toResponseDto: personaDto } = require('../src/application/mappers/persona.mapper');
const { toResponseDto: capillaDto } = require('../src/application/mappers/capilla.mapper');
const { toActualizarPersonaInput } = require('../src/presentation/dtos/persona-inputs');
const { toCrearCapillaInput } = require('../src/presentation/dtos/capilla-inputs');

test('registrar persona aplica las reglas del dominio con sus mensajes', async() => {
    const caso = new RegistrarPersona(new FakePersonaRepository());

    await assert.rejects(() => caso.execute({ cedula: '123', nombres: 'A', apellidos: 'B' }),
        (error) => error instanceof ErrorNegocio && error.message === 'La cédula debe tener exactamente 10 dígitos.');
    await assert.rejects(() => caso.execute({ cedula: '0710000150', nombres: 'A' }),
        (error) => error instanceof ErrorNegocio && error.message === 'Los campos nombres y apellidos son obligatorios.');
});

test('registrar persona no duplica una cédula existente y guarda teléfono nulo por defecto', async() => {
    const repositorio = new FakePersonaRepository();
    const caso = new RegistrarPersona(repositorio);

    const creada = await caso.execute({ cedula: '0710000150', nombres: 'Ana', apellidos: 'Paz' });
    const repetida = await caso.execute({ cedula: '0710000150', nombres: 'Otro', apellidos: 'Nombre' });

    assert.equal(creada.telefono, null);
    assert.equal(repetida, creada);
    assert.equal(repositorio.items.length, 1);
});

test('actualizar capilla deja activa en true cuando no se envía', async() => {
    let recibido;
    const caso = new ActualizarCapilla({ actualizar: async(_id, datos) => { recibido = datos; return null; } });

    await caso.execute(3, { nombre: 'Cristo Liberador', direccion: 'Calle 3', telefono: '072111111' });
    assert.equal(recibido.activa, true);

    await caso.execute(3, { nombre: 'Cristo Liberador', activa: false });
    assert.equal(recibido.activa, false);
});

test('entidades inmutables, DTO de salida en snake_case y validación de entrada', () => {
    const persona = new Persona({ idPersona: 7, cedula: '0710000150', nombres: 'Ana', apellidos: 'Paz', telefono: null });
    const capilla = new Capilla({ idCapilla: 2, nombre: 'Virgen de Fátima', direccion: 'Calle 2', telefono: '072', activa: true });

    assert.equal(Object.isFrozen(persona), true);
    assert.equal(Object.isFrozen(capilla), true);
    assert.deepEqual({ ...personaDto(persona) }, { id_persona: 7, cedula: '0710000150', nombres: 'Ana', apellidos: 'Paz', telefono: null });
    assert.deepEqual({ ...capillaDto(capilla) }, { id_capilla: 2, nombre: 'Virgen de Fátima', direccion: 'Calle 2', telefono: '072', activa: true });

    assert.throws(() => toActualizarPersonaInput({ nombres: 'Solo' }),
        (error) => error instanceof InputError && error.details[0].message === 'Los campos nombres y apellidos son obligatorios');
    assert.throws(() => toCrearCapillaInput({}),
        (error) => error instanceof InputError && error.details[0].message === 'El nombre es obligatorio');
    assert.equal(Object.hasOwn(toCrearCapillaInput({ nombre: 'X', activa: false }), 'activa'), false);
});

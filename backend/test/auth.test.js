'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { Usuario } = require('../src/domain/entities/usuario');
const ErrorDuplicado = require('../src/domain/errors/error-duplicado');
const ErrorNegocio = require('../src/domain/errors/error-negocio');
const FakeUsuarioRepository = require('../src/infrastructure/repositories/fake-usuario-repository');
const IniciarSesion = require('../src/application/use-cases/commands/iniciar-sesion');
const RegistrarLaico = require('../src/application/use-cases/commands/registrar-laico');
const RestablecerContrasena = require('../src/application/use-cases/commands/restablecer-contrasena');
const { toRegistroInput } = require('../src/presentation/dtos/auth-inputs');

const hasherFalso = {
    hashear: async(texto) => `hash:${texto}`,
    comparar: async(texto, hash) => hash === `hash:${texto}`
};
const tokenServiceFalso = { generar: (usuario) => `token-${usuario.idUsuario}` };

const activo = new Usuario({
    idUsuario: 1, correo: 'ana@correo.com', rol: 'Laico', activo: true,
    cedula: '0102030400', nombres: 'Ana', apellidos: 'Pérez'
});
const inactivo = new Usuario({
    idUsuario: 2, correo: 'luis@correo.com', rol: 'Catequista', activo: false,
    cedula: '0710000001', nombres: 'Luis', apellidos: 'Mora'
});

function crearRepositorio() {
    return new FakeUsuarioRepository([activo, inactivo], {
        'ana@correo.com': 'hash:Clave#2026',
        'luis@correo.com': 'hash:Clave#2026'
    });
}

test('inicia sesión y genera el token con el adaptador inyectado', async() => {
    const avisos = [];
    const caso = new IniciarSesion(crearRepositorio(), hasherFalso, tokenServiceFalso, async(t) => avisos.push(t));

    const resultado = await caso.execute('ana@correo.com', 'Clave#2026');

    assert.equal(resultado.token, 'token-1');
    assert.equal(resultado.usuario.idUsuario, 1);
    assert.equal(avisos.length, 0);
});

test('credenciales incorrectas devuelven null y solo la cuenta inactiva avisa al sacerdote', async() => {
    const avisos = [];
    const caso = new IniciarSesion(crearRepositorio(), hasherFalso, tokenServiceFalso, async(t) => avisos.push(t));

    assert.equal(await caso.execute('ana@correo.com', 'Otra#2026'), null);
    assert.equal(await caso.execute('nadie@correo.com', 'Clave#2026'), null);
    assert.equal(avisos.length, 0);

    assert.equal(await caso.execute('luis@correo.com', 'Clave#2026'), null);
    assert.deepEqual(avisos, ['Intento de inicio de sesión con cuenta inactiva']);
});

test('el registro rechaza correo y cédula repetidos con ErrorDuplicado (409)', async() => {
    const personaRepositoryFalso = { buscarPorCedula: async() => null };
    const caso = new RegistrarLaico(crearRepositorio(), personaRepositoryFalso, hasherFalso, async() => {}, async() => {});
    const base = { nombres: 'Rosa', apellidos: 'Paz', contrasena: 'Clave#2026' };

    for (const datos of [
            {...base, correo: 'ana@correo.com', cedula: '0710000076' },
            {...base, correo: 'rosa@correo.com', cedula: '0102030400' }
        ]) {
        await assert.rejects(() => caso.execute(datos), (error) =>
            error instanceof ErrorDuplicado && error.status === 409
        );
    }

    const usuario = await caso.execute({...base, correo: 'rosa@correo.com', cedula: '0710000076' });
    assert.equal(usuario.rol, 'Laico');
});

test('restablecer valida la contraseña antes de consultar y el registro valida la cédula', async() => {
    const caso = new RestablecerContrasena(crearRepositorio(), hasherFalso);

    await assert.rejects(() => caso.execute('ana@correo.com', '123456', 'debil'), ErrorNegocio);
    assert.equal(await caso.execute('ana@correo.com', '123456', 'Nueva#2026'), false);

    assert.throws(
        () => toRegistroInput({ cedula: '1234567890', nombres: 'A', apellidos: 'B', correo: 'a@b.com', contrasena: 'x' }),
        (error) => error.details[0].message === 'La cédula ingresada no es válida'
    );
});

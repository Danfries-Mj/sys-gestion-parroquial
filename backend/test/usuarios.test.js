'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const { Usuario } = require('../src/domain/entities/usuario');
const ErrorNegocio = require('../src/domain/errors/error-negocio');
const InputError = require('../src/presentation/errors/input-error');
const FakeUsuarioRepository = require('../src/infrastructure/repositories/fake-usuario-repository');
const CrearUsuario = require('../src/application/use-cases/commands/crear-usuario');
const ListarUsuarios = require('../src/application/use-cases/queries/listar-usuarios');
const toCrearUsuarioInput = require('../src/presentation/dtos/crear-usuario-input');
const { toResponseDto } = require('../src/application/mappers/usuario.mapper');

const hasherFalso = {
    hashear: async(texto) => `hash:${texto}`,
    comparar: async(texto, hash) => hash === `hash:${texto}`
};
const personaRepositoryFalso = { buscarPorCedula: async() => null };

function crearCasoDeUso(usuarios = []) {
    const repositorio = new FakeUsuarioRepository(usuarios);
    const notificaciones = [];
    const notificar = async(idCapilla, nombre) => notificaciones.push({ idCapilla, nombre });
    const casoDeUso = new CrearUsuario(repositorio, personaRepositoryFalso, hasherFalso, notificar);
    return { repositorio, notificaciones, casoDeUso };
}

const datosValidos = Object.freeze({
    cedula: '0102030400',
    nombres: 'Ana',
    apellidos: 'Pérez',
    telefono: '0991234567',
    correo: 'ana@correo.com',
    contrasena: 'Clave#2026',
    rol: 'Laico',
    idCapilla: 1
});

test('crea el usuario con un repositorio falso y notifica a la capilla', async() => {
    const { repositorio, notificaciones, casoDeUso } = crearCasoDeUso();

    const usuario = await casoDeUso.execute(datosValidos, 1);

    assert.ok(usuario instanceof Usuario);
    assert.equal(usuario.correo, 'ana@correo.com');
    assert.equal(repositorio.items.length, 1);
    assert.deepEqual(notificaciones, [{ idCapilla: 1, nombre: 'Ana Pérez' }]);
});

test('rechaza rol inválido, correo repetido, contraseña débil y segundo sacerdote', async() => {
    const sacerdote = new Usuario({ idUsuario: 1, correo: 'cura@correo.com', rol: 'Sacerdote', activo: true });
    const { casoDeUso } = crearCasoDeUso([sacerdote]);

    const casos = [
        [{ ...datosValidos, rol: 'Obispo' }, /Rol inválido/],
        [{ ...datosValidos, correo: 'cura@correo.com' }, /Ya existe un usuario registrado con ese correo/],
        [{ ...datosValidos, contrasena: 'debil' }, /La contraseña debe tener/],
        [{ ...datosValidos, rol: 'Sacerdote' }, /Solo puede haber uno activo/]
    ];

    for (const [datos, mensaje] of casos) {
        await assert.rejects(() => casoDeUso.execute(datos, 1), (error) =>
            error instanceof ErrorNegocio && error.status === 400 && mensaje.test(error.message)
        );
    }
});

test('el coordinador solo lista usuarios de su capilla', async() => {
    const repositorio = new FakeUsuarioRepository([
        new Usuario({ idUsuario: 1, rol: 'Laico', idCapilla: 1, activo: true }),
        new Usuario({ idUsuario: 2, rol: 'Laico', idCapilla: 2, activo: true })
    ]);
    const listar = new ListarUsuarios(repositorio);

    const resultado = await listar.execute({ idCapilla: 2 }, { rol: 'Coordinador', id_capilla: 1 });

    assert.deepEqual(resultado.map((u) => u.idUsuario), [1]);
});

test('el DTO de entrada valida obligatorios y cédula, y descarta campos extra', () => {
    assert.throws(() => toCrearUsuarioInput({}), InputError);
    assert.throws(() => toCrearUsuarioInput(null), InputError);
    assert.throws(
        () => toCrearUsuarioInput({ ...datosValidos, id_capilla: 1, cedula: '1234567890' }),
        (error) => error.details[0].message === 'La cédula ingresada no es válida'
    );

    const entrada = toCrearUsuarioInput({ ...datosValidos, id_capilla: 1, contrasena_hash: 'x', activo: false });
    assert.equal(Object.isFrozen(entrada), true);
    assert.equal(Object.hasOwn(entrada, 'contrasena_hash'), false);
    assert.equal(Object.hasOwn(entrada, 'activo'), false);
});

test('la entidad es inmutable y el DTO de salida conserva los nombres del frontend', () => {
    const usuario = new Usuario({ idUsuario: 5, rol: 'Tesorero', correo: 't@correo.com', idCapilla: null, activo: true });

    assert.equal(Object.isFrozen(usuario), true);
    assert.throws(() => { 'use strict'; usuario.rol = 'Sacerdote'; }, TypeError);
    assert.throws(() => new Usuario({ idUsuario: 5, rol: 'Obispo' }), ErrorNegocio);

    assert.deepEqual({ ...toResponseDto(usuario) }, {
        id_usuario: 5,
        correo: 't@correo.com',
        rol: 'Tesorero',
        id_capilla: null,
        activo: true
    });
});

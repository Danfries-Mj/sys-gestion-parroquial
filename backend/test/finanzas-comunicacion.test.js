'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Fondo = require('../src/domain/entities/fondo');
const Donacion = require('../src/domain/entities/donacion');
const RegistroAuditoria = require('../src/domain/entities/registro-auditoria');
const { Usuario } = require('../src/domain/entities/usuario');
const ErrorDuplicado = require('../src/domain/errors/error-duplicado');
const ErrorNegocio = require('../src/domain/errors/error-negocio');
const { esSinPermiso } = require('../src/domain/errors/sin-permiso');
const InputError = require('../src/presentation/errors/input-error');
const GenerarCierreMes = require('../src/application/use-cases/commands/generar-cierre-mes');
const RevisarDonacion = require('../src/application/use-cases/commands/revisar-donacion');
const RegistrarMovimientoFinanciero = require('../src/application/use-cases/commands/registrar-movimiento-financiero');
const NotificarTesoreroPorMovimiento = require('../src/application/use-cases/commands/notificar-tesorero-por-movimiento');
const EnviarNotificacionMiembros = require('../src/application/use-cases/commands/enviar-notificacion-miembros');
const { toResponseDto } = require('../src/application/mappers/registro-auditoria.mapper');
const { toRegistrarMovimientoInput } = require('../src/presentation/dtos/finanzas-inputs');

const tesoreroCapilla2 = { id_usuario: 9, rol: 'Tesorero', id_capilla: 2 };
const tesoreroGeneral = { id_usuario: 19, rol: 'Tesorero', id_capilla: null };
const sacerdote = { id_usuario: 1, rol: 'Sacerdote', id_capilla: null };
const usuario = (datos) => new Usuario({ idUsuario: 1, rol: 'Laico', activo: true, ...datos });

test('un mes en curso no se cierra (400) y un cierre no se repite (409)', async() => {
    let creados = 0;
    const repositorio = {
        buscarPorPeriodo: async(mes) => (mes === 9 ? { idCierre: 1 } : null),
        calcularTotales: async() => ({ totalIngresos: 100, totalEgresos: 40 }),
        crear: async(datos) => { creados++; return datos; }
    };
    const caso = new GenerarCierreMes(repositorio, () => new Date(2026, 10, 13));

    await assert.rejects(caso.execute({ mes: 11, anio: 2026 }, sacerdote), (error) => error.constructor === ErrorNegocio);
    await assert.rejects(caso.execute({ mes: 9, anio: 2026 }, sacerdote),
        (error) => error instanceof ErrorDuplicado && /Ya existe un cierre registrado para 9\/2026/.test(error.message));

    const cierre = await caso.execute({ mes: '10', anio: '2026' }, tesoreroCapilla2);
    assert.equal(creados, 1);
    assert.equal(cierre.idCapilla, 2);
    assert.equal(cierre.totalIngresos, 100);
});

test('el Tesorero general no aprueba donaciones de una capilla; el de esa capilla sí', async() => {
    const donacion = new Donacion({ idDonacion: 27, idUsuario: 2, idCapilla: 2, idFondo: null, monto: '10.00', estado: 'Pendiente' });
    const avisos = [];
    const repositorio = {
        buscarPorId: async() => donacion,
        cambiarEstado: async(id, estado) => new Donacion({ ...donacion, estado })
    };
    const caso = new RevisarDonacion(repositorio, async(...args) => avisos.push(args), 'Aprobado');

    await assert.rejects(caso.execute(27, tesoreroGeneral), esSinPermiso);
    const aprobada = await caso.execute(27, tesoreroCapilla2);

    assert.equal(aprobada.estado, 'Aprobado');
    assert.deepEqual(avisos, [[2, 'Donación aprobada', 'Tu donación de $10.00 fue aprobada. ¡Gracias por tu aporte!']]);
});

test('un movimiento en un fondo de otra capilla se rechaza antes de escribir', async() => {
    let escrituras = 0;
    const fondos = { buscarPorId: async(id) => new Fondo({ idFondo: id, nombre: 'F', idCapilla: id === 2 ? 1 : 2 }) };
    const movimientos = { crear: async() => { escrituras++; } };
    const caso = new RegistrarMovimientoFinanciero(movimientos, fondos, { execute: async() => {} });

    await assert.rejects(
        caso.execute({ tipo: 'Ingreso', idFondo: 2, monto: 10, fecha: '2026-10-10' }, tesoreroCapilla2),
        esSinPermiso
    );
    await assert.rejects(
        caso.execute({ tipo: 'Otro', idFondo: 3, monto: 10, fecha: '2026-10-10' }, tesoreroCapilla2),
        (error) => error.constructor === ErrorNegocio && /Tipo inválido/.test(error.message)
    );
    assert.equal(escrituras, 0);
});

test('el aviso de un movimiento del Sacerdote solo llega al Tesorero del alcance del fondo', async() => {
    const avisados = [];
    const usuarios = {
        buscar: async() => [usuario({ idUsuario: 4, rol: 'Tesorero', idCapilla: 1 }), usuario({ idUsuario: 19, rol: 'Tesorero', idCapilla: null })]
    };
    const caso = new NotificarTesoreroPorMovimiento(usuarios, async(ids) => avisados.push(...ids));

    await caso.execute({ categoria: 'Luz', monto: 4.5 }, new Fondo({ idFondo: 4, nombre: 'Fondo General', idCapilla: null }), 'registró');
    assert.deepEqual(avisados, [19]);
});

test('el Coordinador no puede avisar a un miembro de otra capilla y no se incluye en el envío masivo', async() => {
    const coordinador = { id_usuario: 3, rol: 'Coordinador', id_capilla: 1 };
    const enviados = [];
    const usuarios = {
        buscarPorId: async() => usuario({ idUsuario: 2, idCapilla: 2 }),
        buscar: async() => [usuario({ idUsuario: 3, idCapilla: 1 }), usuario({ idUsuario: 5, idCapilla: 1 })]
    };
    const caso = new EnviarNotificacionMiembros(usuarios, { crearVarias: async(ids) => enviados.push(...ids) });

    await assert.rejects(caso.execute(coordinador, { idUsuario: 2, titulo: 'T', mensaje: 'M' }), /no pertenece a tu capilla/);
    assert.equal(await caso.execute(coordinador, { titulo: 'T', mensaje: 'M' }), 1);
    assert.deepEqual(enviados, [5]);
});

test('el DTO de auditoría oculta los hashes de contraseña y de código de recuperación sin tocar el resto del detalle (D-14)', () => {
    const registro = new RegistroAuditoria({
        idAuditoria: 1, accion: 'UPDATE', tablaAfectada: 'usuarios',
        detalle: { correo: 'a@x.com', contrasena_hash: '$2a$10$hash', codigo_recuperacion_hash: 'abc' }
    });

    const dto = toResponseDto(registro);
    assert.deepEqual(dto.detalle, { correo: 'a@x.com' });
    assert.equal('codigo_recuperacion_hash' in dto.detalle, false);
    assert.equal(registro.detalle.contrasena_hash, '$2a$10$hash');
});

test('el DTO de movimiento acepta monto 0 como presente y luego lo rechaza por no ser positivo', () => {
    assert.throws(() => toRegistrarMovimientoInput({ tipo: 'Ingreso', id_fondo: 3, fecha: '2026-10-10' }),
        (error) => error instanceof InputError && /obligatorios/.test(error.details[0].message));
    assert.throws(() => toRegistrarMovimientoInput({ tipo: 'Ingreso', id_fondo: 3, monto: 0, fecha: '2026-10-10' }),
        (error) => error.details[0].message === 'El monto debe ser mayor a cero');
});

test('borrar un registro referenciado se traduce a error de negocio; insertar una referencia inexistente no', () => {
    const { traducirErrorPostgres, MENSAJE_REGISTROS_RELACIONADOS } = require('../src/infrastructure/database/errores-postgres');

    const alBorrar = traducirErrorPostgres(Object.assign(
        new Error('update or delete on table "capillas" violates foreign key constraint "usuarios_id_capilla_fkey" on table "usuarios"'),
        { code: '23503' }
    ));
    assert.equal(alBorrar.constructor, ErrorNegocio);
    assert.equal(alBorrar.message, MENSAJE_REGISTROS_RELACIONADOS);

    const alInsertar = Object.assign(
        new Error('insert or update on table "fondos" violates foreign key constraint "fondos_id_capilla_fkey"'),
        { code: '23503' }
    );
    assert.equal(traducirErrorPostgres(alInsertar), alInsertar);
});

test('el envío a varios destinatarios se confirma completo o se revierte completo', async() => {
    const PostgresNotificacionRepository = require('../src/infrastructure/repositories/postgres-notificacion-repository');
    const sentencias = [];
    const cliente = {
        query: async(sql, valores) => {
            sentencias.push(valores ? `INSERT ${valores[0]}` : sql);
            if (valores && valores[0] === 99) throw new Error('usuario inexistente');
            return { rows: [{ id_notificacion: valores?.[0], id_usuario: valores?.[0], titulo: 'T', mensaje: 'M', leida: false }] };
        },
        release: () => sentencias.push('release')
    };
    const repo = new PostgresNotificacionRepository({ connect: async() => cliente });

    assert.equal((await repo.crearVarias([5, 6], 'T', 'M')).length, 2);
    await assert.rejects(repo.crearVarias([7, 99], 'T', 'M'), /usuario inexistente/);
    assert.deepEqual(await repo.crearVarias([], 'T', 'M'), []);

    assert.deepEqual(sentencias, [
        'BEGIN', 'INSERT 5', 'INSERT 6', 'COMMIT', 'release',
        'BEGIN', 'INSERT 7', 'INSERT 99', 'ROLLBACK', 'release'
    ]);
});

test('el DTO de beneficiario rechaza un rol que la base no admite', () => {
    const { toRegistrarSolicitudInput, toRegistrarBeneficiarioInput } = require('../src/presentation/dtos/sacramentos-inputs');
    const esRolInvalido = (error) => error instanceof InputError && /Rol de beneficiario inválido/.test(error.details[0].message);

    assert.throws(() => toRegistrarBeneficiarioInput({ id_solicitud: 47, rol_beneficiario: 'Padrino' }), esRolInvalido);
    assert.throws(() => toRegistrarSolicitudInput({ sacramento: 'Bautizo', beneficiarios: [{ nombres: 'Sin rol' }] }, 2), esRolInvalido);
    assert.equal(toRegistrarBeneficiarioInput({ id_solicitud: 47, rol_beneficiario: 'Tercero' }).rolBeneficiario, 'Tercero');
});

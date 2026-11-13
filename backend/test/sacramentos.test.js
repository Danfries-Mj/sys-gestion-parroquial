'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const Certificado = require('../src/domain/entities/certificado');
const Documento = require('../src/domain/entities/documento');
const ErrorNegocio = require('../src/domain/errors/error-negocio');
const { esSinPermiso } = require('../src/domain/errors/sin-permiso');
const InputError = require('../src/presentation/errors/input-error');
const RegistrarSolicitudSacramento = require('../src/application/use-cases/commands/registrar-solicitud-sacramento');
const RechazarCertificado = require('../src/application/use-cases/commands/rechazar-certificado');
const ObtenerDocumentoPorId = require('../src/application/use-cases/queries/obtener-documento-por-id');
const { toRegistrarSolicitudInput } = require('../src/presentation/dtos/sacramentos-inputs');

const certificado = (datos) => new Certificado({
    idCertificado: 5, idPersona: 9, tipo: 'Bautismo', estado: 'Pendiente', ...datos
});

/** Repositorio de solicitudes falso que registra lo que se intentó crear. */
function solicitudesFalsas() {
    const creadas = [];
    return {
        creadas,
        crearConBeneficiarios: async(datos, beneficiarios) => {
            creadas.push({ datos, beneficiarios });
            return { idSolicitud: 100, ...datos };
        }
    };
}

const usuarios = { buscarPorId: async() => ({ idUsuario: 2, idPersona: 9 }) };
const certificadosEmitidos = (tipos) => ({
    buscarEmitido: async(idPersona, tipo) => (tipos.includes(tipo) ? certificado({ tipo, estado: 'Emitido' }) : null)
});

test('una solicitud propia sin el certificado prerrequisito se rechaza antes de escribir', async() => {
    const solicitudes = solicitudesFalsas();
    const caso = new RegistrarSolicitudSacramento(solicitudes, usuarios, certificadosEmitidos([]));

    await assert.rejects(
        caso.execute({ idUsuario: 2, sacramento: 'Primera Comunion', modalidad: 'Propia' }),
        (error) => error instanceof ErrorNegocio && /Bautismo/.test(error.message)
    );
    assert.equal(solicitudes.creadas.length, 0);
});

test('no se puede volver a solicitar un sacramento ya recibido', async() => {
    const caso = new RegistrarSolicitudSacramento(solicitudesFalsas(), usuarios, certificadosEmitidos(['Bautismo', 'Primera Comunion']));

    await assert.rejects(
        caso.execute({ idUsuario: 2, sacramento: 'Primera Comunion', modalidad: 'Propia' }),
        /Ya tienes el certificado de Primera Comunion/
    );
});

test('una solicitud para terceros no valida al solicitante y entrega los beneficiarios', async() => {
    const solicitudes = solicitudesFalsas();
    const caso = new RegistrarSolicitudSacramento(solicitudes, usuarios, certificadosEmitidos([]));
    const beneficiarios = [{ rol_beneficiario: 'Bautizando', cedula: '0710002007' }];

    await caso.execute({ idUsuario: 2, sacramento: 'Bautizo', modalidad: 'Terceros', beneficiarios });

    assert.equal(solicitudes.creadas.length, 1);
    assert.deepEqual(solicitudes.creadas[0].beneficiarios, beneficiarios);
});

test('el DTO de entrada rechaza un sacramento ausente y una cédula de beneficiario inválida', () => {
    assert.throws(() => toRegistrarSolicitudInput({}, 2), InputError);
    assert.throws(
        () => toRegistrarSolicitudInput({ sacramento: 'Bautizo', beneficiarios: [{ cedula: '1234567890' }] }, 2),
        InputError
    );
});

test('rechazar un certificado emitido es un error de negocio y no modifica nada', async() => {
    let rechazos = 0;
    const certificados = {
        buscarPorId: async() => certificado({ estado: 'Emitido' }),
        rechazar: async() => { rechazos++; }
    };
    const caso = new RechazarCertificado(certificados, {}, {}, {}, {}, {}, async() => {});

    await assert.rejects(caso.execute(5), ErrorNegocio);
    assert.equal(rechazos, 0);
});

test('rechazar un Bautismo rechaza la solicitud de Primera Comunión y elimina el inscrito pendiente', async() => {
    const notificaciones = [];
    const solicitudesRechazadas = [];
    const inscritosEliminados = [];
    const caso = new RechazarCertificado(
        {
            buscarPorId: async() => certificado({}),
            rechazar: async() => certificado({ estado: 'Rechazado' })
        },
        { buscarPorPersona: async() => ({ idUsuario: 2 }) },
        { buscarPorId: async() => ({ idPersona: 9, cedula: '0710002007' }) },
        {
            buscarPendientePorBeneficiario: async(idPersona, sacramento) =>
                ({ idSolicitud: 47, idUsuario: 2, sacramento }),
            rechazar: async(id) => { solicitudesRechazadas.push(id); }
        },
        {
            buscarPendientePorCedula: async(cedula, nivel) =>
                ({ idInscrito: 52, idCatequista: 20, nombres: 'Nuevo', nivel })
        },
        { execute: async(id) => { inscritosEliminados.push(id); } },
        async(idUsuario, titulo) => { notificaciones.push({ idUsuario, titulo }); }
    );

    const resultado = await caso.execute(5);

    assert.equal(resultado.estado, 'Rechazado');
    assert.deepEqual(solicitudesRechazadas, [47]);
    assert.deepEqual(inscritosEliminados, [52]);
    assert.deepEqual(notificaciones.map((n) => n.idUsuario), [2, 2, 20]);
});

test('un Laico no puede ver el documento de otro usuario, pero el Tesorero sí', async() => {
    const documento = new Documento({ idDocumento: 6, idUsuario: 5, archivoNombre: 'x.png', archivoUrl: 'data:' });
    const caso = new ObtenerDocumentoPorId({ buscarPorId: async() => documento });

    await assert.rejects(caso.execute(6, { id_usuario: 2, rol: 'Laico' }), esSinPermiso);
    assert.equal(await caso.execute(6, { id_usuario: 3, rol: 'Tesorero' }), documento);
    assert.equal(await caso.execute(6, { id_usuario: 5, rol: 'Laico' }), documento);
});

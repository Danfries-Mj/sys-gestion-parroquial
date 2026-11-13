const { toResponseDto, toResponseDtoList } = require('../../application/mappers/usuario.mapper');
const { ERROR_SACERDOTE_UNICO } = require('../../application/use-cases/commands/validar-unico-sacerdote');
const toCrearUsuarioInput = require('../dtos/crear-usuario-input');
const toActualizarUsuarioInput = require('../dtos/actualizar-usuario-input');
const toActualizarPerfilInput = require('../dtos/actualizar-perfil-input');
const conContexto = require('../errors/con-contexto');

const MENSAJE_SACERDOTE_UNICO = 'Error. No puede haber un sacerdote más';

/** Mensaje público de la operación; el caso del sacerdote único tiene uno propio. */
function contextoDeOperacion(error, mensajeOperacion) {
    return error.message === ERROR_SACERDOTE_UNICO ? MENSAJE_SACERDOTE_UNICO : mensajeOperacion;
}

class UsuarioController {
    constructor(
        listarUsuarios,
        obtenerUsuarioPorId,
        obtenerUsuarioPorCedula,
        crearUsuario,
        actualizarUsuario,
        actualizarPerfilUsuario,
        desactivarUsuario,
        activarUsuario
    ) {
        this.listarUsuarios = listarUsuarios;
        this.obtenerUsuarioPorId = obtenerUsuarioPorId;
        this.obtenerUsuarioPorCedula = obtenerUsuarioPorCedula;
        this.crearUsuario = crearUsuario;
        this.actualizarUsuario = actualizarUsuario;
        this.actualizarPerfilUsuario = actualizarPerfilUsuario;
        this.desactivarUsuario = desactivarUsuario;
        this.activarUsuario = activarUsuario;
    }

    listar = async(req, res, next) => {
        try {
            const usuarios = await this.listarUsuarios.execute({
                rol: req.query.rol,
                idCapilla: req.query.id_capilla
            }, req.usuario);

            res.json({
                mensaje: 'Listado de usuarios',
                total: usuarios.length,
                usuarios: toResponseDtoList(usuarios)
            });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const usuario = await this.obtenerUsuarioPorId.execute(Number(req.params.id));

            if (!usuario) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }

            res.json({ mensaje: 'Usuario encontrado', usuario: toResponseDto(usuario) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorCedula = async(req, res, next) => {
        try {
            const usuario = await this.obtenerUsuarioPorCedula.execute(req.params.cedula);

            if (!usuario) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }

            res.json({ mensaje: 'Usuario encontrado', usuario: toResponseDto(usuario) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const datos = toCrearUsuarioInput(req.body);
            const usuario = await this.crearUsuario.execute(datos, req.usuario.id_usuario);

            res.status(201).json({
                mensaje: 'Usuario creado correctamente',
                usuario: toResponseDto(usuario)
            });
        } catch (error) {
            next(conContexto(error, contextoDeOperacion(error, 'Error al crear usuario')));
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toActualizarUsuarioInput(req.body);
            const usuario = await this.actualizarUsuario.execute(
                Number(req.params.id), datos, req.usuario.id_usuario
            );

            if (!usuario) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }

            res.json({ mensaje: 'Usuario actualizado correctamente', usuario: toResponseDto(usuario) });
        } catch (error) {
            next(conContexto(error, contextoDeOperacion(error, 'Error al actualizar usuario')));
        }
    };

    editarPerfilPropio = async(req, res, next) => {
        try {
            const id = Number(req.params.id);

            if (id !== req.usuario.id_usuario) {
                return res.status(403).json({ mensaje: 'Solo puede editar su propio perfil' });
            }

            const datos = toActualizarPerfilInput(req.body);
            const usuario = await this.actualizarPerfilUsuario.execute(id, datos);

            res.json({ mensaje: 'Perfil actualizado correctamente', usuario: toResponseDto(usuario) });
        } catch (error) {
            next(conContexto(error, 'Error al actualizar el perfil'));
        }
    };

    desactivar = async(req, res, next) => {
        try {
            const usuario = await this.desactivarUsuario.execute(Number(req.params.id), req.usuario.id_usuario);

            if (!usuario) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }

            res.json({ mensaje: 'Usuario desactivado correctamente', usuario: toResponseDto(usuario) });
        } catch (error) {
            next(error);
        }
    };

    activar = async(req, res, next) => {
        try {
            const usuario = await this.activarUsuario.execute(Number(req.params.id), req.usuario.id_usuario);

            if (!usuario) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }

            res.json({ mensaje: 'Usuario activado correctamente', usuario: toResponseDto(usuario) });
        } catch (error) {
            next(conContexto(error, contextoDeOperacion(error, 'Error al activar usuario')));
        }
    };
}

module.exports = UsuarioController;

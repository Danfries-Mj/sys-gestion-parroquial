const { toResponseDto } = require('../../application/mappers/usuario.mapper');
const { toLoginInput, toRegistroInput, toOlvideInput, toRestablecerInput } = require('../dtos/auth-inputs');
const conContexto = require('../errors/con-contexto');
const { log } = require('../../infrastructure/observability/trace');

class AuthController {
    constructor(iniciarSesion, registrarLaico, verificarCedulaDisponible, solicitarRecuperacion, restablecerContrasena) {
        this.iniciarSesion = iniciarSesion;
        this.registrarLaico = registrarLaico;
        this.verificarCedulaDisponible = verificarCedulaDisponible;
        this.solicitarRecuperacion = solicitarRecuperacion;
        this.restablecerContrasena = restablecerContrasena;
    }

    login = async(req, res, next) => {
        try {
            const { correo, contrasena } = toLoginInput(req.body);
            const resultado = await this.iniciarSesion.execute(correo, contrasena);

            if (!resultado) {
                return res.status(401).json({ mensaje: 'Credenciales inválidas o usuario inactivo' });
            }

            res.json({
                mensaje: 'Inicio de sesión exitoso',
                usuario: toResponseDto(resultado.usuario),
                token: resultado.token
            });
        } catch (error) {
            next(error);
        }
    };

    registro = async(req, res, next) => {
        try {
            const datos = toRegistroInput(req.body);
            const usuario = await this.registrarLaico.execute(datos);

            res.status(201).json({
                mensaje: 'Registro exitoso, ya puede iniciar sesión',
                usuario: toResponseDto(usuario)
            });
        } catch (error) {
            next(conContexto(error, 'Error al registrar el usuario'));
        }
    };

    cedulaDisponible = async(req, res, next) => {
        try {
            res.json(await this.verificarCedulaDisponible.execute(req.params.cedula));
        } catch (error) {
            next(error);
        }
    };

    /**
     * Por seguridad responde siempre lo mismo, exista o no el correo; un fallo
     * interno (por ejemplo, del envío de correo) solo queda en el log.
     */
    olvideContrasena = async(req, res, next) => {
        let correo;
        try {
            ({ correo } = toOlvideInput(req.body));
        } catch (error) {
            return next(error);
        }

        try {
            await this.solicitarRecuperacion.execute(correo);
        } catch (error) {
            log('recuperacion_fallida', { error: error.message });
        }

        res.json({
            mensaje: 'Si el correo está registrado, recibirás un mensaje con instrucciones para restablecer tu contraseña'
        });
    };

    restablecer = async(req, res, next) => {
        try {
            const { correo, codigo, contrasena } = toRestablecerInput(req.body);
            const exito = await this.restablecerContrasena.execute(correo, codigo, contrasena);

            if (!exito) {
                return res.status(400).json({ mensaje: 'El código es inválido o ha expirado' });
            }

            res.json({ mensaje: 'Contraseña restablecida correctamente' });
        } catch (error) {
            next(conContexto(error, 'Error al restablecer la contraseña'));
        }
    };
}

module.exports = AuthController;

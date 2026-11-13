class IniciarSesion {
    constructor(usuarioRepository, hasher, tokenService, notificarSacerdote) {
        this.usuarioRepository = usuarioRepository;
        this.hasher = hasher;
        this.tokenService = tokenService;
        this.notificarSacerdote = notificarSacerdote;
    }

    /**
     * Devuelve { usuario, token } o null. Las credenciales incorrectas y la cuenta
     * inactiva responden igual al cliente; solo cuando la contraseña era la correcta
     * pero la cuenta está inactiva se avisa al Sacerdote (para no generar una
     * notificación con solo adivinar el correo de alguien).
     */
    async execute(correo, contrasena) {
        const credenciales = await this.usuarioRepository.buscarCredencialesPorCorreo(correo);

        if (!credenciales) {
            return null;
        }

        const contrasenaValida = await this.hasher.comparar(contrasena, credenciales.contrasenaHash);

        if (!contrasenaValida) {
            return null;
        }

        const { usuario } = credenciales;

        if (!usuario.activo) {
            await this.notificarSacerdote(
                'Intento de inicio de sesión con cuenta inactiva',
                `${usuario.nombres} ${usuario.apellidos} (${usuario.rol}, cédula ${usuario.cedula}) intentó iniciar sesión con su cuenta inactiva.`
            );
            return null;
        }

        return { usuario, token: this.tokenService.generar(usuario) };
    }
}

module.exports = IniciarSesion;

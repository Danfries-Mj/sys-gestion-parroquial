class VerificarCedulaDisponible {
    constructor(usuarioRepository, personaRepository) {
        this.usuarioRepository = usuarioRepository;
        this.personaRepository = personaRepository;
    }

    /**
     * Si la cédula ya tiene una persona registrada sin cuenta de usuario se
     * devuelven sus datos para autocompletar el registro: sigue disponible, solo
     * que se vinculará a esa persona en vez de crear una nueva.
     */
    async execute(cedula) {
        const usuario = await this.usuarioRepository.buscarPorCedula(cedula);

        if (usuario) {
            return { disponible: false, personaExistente: null };
        }

        const persona = await this.personaRepository.buscarPorCedula(cedula);

        return {
            disponible: true,
            personaExistente: persona ?
                { nombres: persona.nombres, apellidos: persona.apellidos, telefono: persona.telefono } :
                null
        };
    }
}

module.exports = VerificarCedulaDisponible;

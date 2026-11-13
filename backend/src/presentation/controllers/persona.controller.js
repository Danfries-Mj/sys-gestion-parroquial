const { toResponseDto, toResponseDtoList } = require('../../application/mappers/persona.mapper');
const { toRegistrarPersonaInput, toActualizarPersonaInput } = require('../dtos/persona-inputs');
const conContexto = require('../errors/con-contexto');

class PersonaController {
    constructor(
        listarPersonas,
        obtenerPersonaPorId,
        obtenerPersonaPorCedula,
        registrarPersona,
        actualizarPersona,
        eliminarPersona
    ) {
        this.listarPersonas = listarPersonas;
        this.obtenerPersonaPorId = obtenerPersonaPorId;
        this.obtenerPersonaPorCedula = obtenerPersonaPorCedula;
        this.registrarPersona = registrarPersona;
        this.actualizarPersona = actualizarPersona;
        this.eliminarPersona = eliminarPersona;
    }

    listar = async(req, res, next) => {
        try {
            const personas = await this.listarPersonas.execute();
            res.json({ mensaje: 'Listado de personas', total: personas.length, personas: toResponseDtoList(personas) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorId = async(req, res, next) => {
        try {
            const persona = await this.obtenerPersonaPorId.execute(Number(req.params.id));

            if (!persona) {
                return res.status(404).json({ mensaje: 'Persona no encontrada' });
            }

            res.json({ mensaje: 'Persona encontrada', persona: toResponseDto(persona) });
        } catch (error) {
            next(error);
        }
    };

    buscarPorCedula = async(req, res, next) => {
        try {
            const persona = await this.obtenerPersonaPorCedula.execute(req.params.cedula);

            if (!persona) {
                return res.status(404).json({ mensaje: 'Persona no encontrada' });
            }

            res.json({ mensaje: 'Persona encontrada', persona: toResponseDto(persona) });
        } catch (error) {
            next(error);
        }
    };

    registrar = async(req, res, next) => {
        try {
            const persona = await this.registrarPersona.execute(toRegistrarPersonaInput(req.body));
            res.status(201).json({ mensaje: 'Persona registrada correctamente', persona: toResponseDto(persona) });
        } catch (error) {
            next(conContexto(error, 'Error al registrar persona'));
        }
    };

    editar = async(req, res, next) => {
        try {
            const datos = toActualizarPersonaInput(req.body);
            const persona = await this.actualizarPersona.execute(Number(req.params.id), datos);

            if (!persona) {
                return res.status(404).json({ mensaje: 'Persona no encontrada' });
            }

            res.json({ mensaje: 'Persona actualizada correctamente', persona: toResponseDto(persona) });
        } catch (error) {
            next(error);
        }
    };

    borrar = async(req, res, next) => {
        try {
            const persona = await this.eliminarPersona.execute(Number(req.params.id));

            if (!persona) {
                return res.status(404).json({ mensaje: 'Persona no encontrada' });
            }

            res.json({ mensaje: 'Persona eliminada correctamente', persona: toResponseDto(persona) });
        } catch (error) {
            next(error);
        }
    };
}

module.exports = PersonaController;

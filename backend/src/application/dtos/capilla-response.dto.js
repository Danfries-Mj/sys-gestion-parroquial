/** DTO de salida de capilla con los nombres de campo que consume el frontend. */
class CapillaResponseDto {
    constructor(capilla) {
        this.id_capilla = capilla.idCapilla;
        this.nombre = capilla.nombre;
        this.direccion = capilla.direccion;
        this.telefono = capilla.telefono;
        this.activa = capilla.activa;
    }
}

module.exports = CapillaResponseDto;

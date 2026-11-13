class BeneficiarioSolicitud {
    constructor({
        idBeneficiario,
        idSolicitud,
        rolBeneficiario,
        nombres,
        apellidos,
        cedula,
        idPersona,
        telefono
    }) {
        if (!Number.isInteger(idBeneficiario) || idBeneficiario <= 0) {
            throw new Error('ID de beneficiario inválido');
        }

        this.idBeneficiario = idBeneficiario;
        this.idSolicitud = idSolicitud;
        this.rolBeneficiario = rolBeneficiario;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.cedula = cedula;
        this.idPersona = idPersona;
        this.telefono = telefono;
        Object.freeze(this);
    }
}

module.exports = BeneficiarioSolicitud;

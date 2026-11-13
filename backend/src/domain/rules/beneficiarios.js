// Roles que admite la restricción CHECK de beneficiarios_solicitud.rol_beneficiario.
const ROLES_BENEFICIARIO = Object.freeze(['Bautizando', 'Tercero', 'Conyuge']);

const esRolBeneficiarioValido = (rol) => ROLES_BENEFICIARIO.includes(rol);

module.exports = { ROLES_BENEFICIARIO, esRolBeneficiarioValido };

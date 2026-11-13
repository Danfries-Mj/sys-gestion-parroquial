/**
 * Puerto para cifrar y comparar contraseñas y códigos de recuperación.
 */
class Hasher {
    async hashear(_texto) {
        throw new Error('Hasher.hashear debe ser implementado');
    }

    async comparar(_texto, _hash) {
        throw new Error('Hasher.comparar debe ser implementado');
    }
}

module.exports = Hasher;

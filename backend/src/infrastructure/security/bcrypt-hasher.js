const bcrypt = require('bcryptjs');
const Hasher = require('../../domain/ports/hasher');

class BcryptHasher extends Hasher {
    async hashear(texto) {
        const salt = await bcrypt.genSalt(10);
        return bcrypt.hash(texto, salt);
    }

    async comparar(texto, hash) {
        return bcrypt.compare(texto, hash);
    }
}

module.exports = BcryptHasher;

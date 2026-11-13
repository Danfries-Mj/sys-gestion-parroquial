const { Pool } = require('pg');
const { dbConfig } = require('../config/db.config');

const pool = new Pool({
    ...dbConfig,
    max: 5,
    connectionTimeoutMillis: 2000,
    idleTimeoutMillis: 30000
});

const verificarConexion = async() => {
    try {
        await pool.query('SELECT NOW()');
        console.log('Conectado a PostgreSQL');
    } catch (error) {
        console.error('Error al conectar con PostgreSQL:', error.message);
    }
};

module.exports = {
    pool,
    verificarConexion
};

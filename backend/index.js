require('dotenv').config();
const { dataSource } = require('./src/infrastructure/database/typeorm-data-source');
const { createApp } = require('./src/app');
const { verificarConexion } = require('./src/database/connection');

const PORT = process.env.PORT || 3000;

async function main() {
    await dataSource.initialize(); // una sola vez, antes de iniciar la API (taller)
    const app = createApp(dataSource);
    app.listen(PORT, async() => {
        console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
        await verificarConexion();
    });
}

main().catch(error => {
    console.error('No se pudo iniciar la API:', error.message);
    process.exit(1);
});

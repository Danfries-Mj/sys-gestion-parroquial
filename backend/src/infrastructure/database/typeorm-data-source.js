require('dotenv').config();
const path = require('node:path');
const { DataSource } = require('typeorm');
const { dbConfig } = require('../../config/db.config');
const EventoRecord = require('./entities/evento-record');
const TypeOrmTraceLogger = require('../observability/typeorm-trace-logger');

/**
 * DataSource de TypeORM, como en el taller (D-06). Usa las mismas variables DB_*
 * que el pool de pg. synchronize: false: el esquema lo definen el respaldo de la
 * base y las migraciones, nunca las entidades.
 */
const dataSource = new DataSource({
    type: 'postgres',
    host: dbConfig.host,
    port: dbConfig.port || 5432,
    username: dbConfig.user,
    password: dbConfig.password,
    database: dbConfig.database,
    entities: [EventoRecord],
    migrations: [path.join(__dirname, 'migrations', '*.js')],
    migrationsTableName: 'typeorm_migrations',
    synchronize: false,
    logging: ['query', 'error'],
    logger: new TypeOrmTraceLogger(),
    extra: { max: 5, connectionTimeoutMillis: 2000 }
});

module.exports = { dataSource };

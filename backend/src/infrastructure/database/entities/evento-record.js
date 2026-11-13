const { EntitySchema } = require('typeorm');

// Registro de persistencia de la tabla eventos (no es la entidad de dominio).
// Lo usa la unidad de trabajo de TypeORM para leer el evento con bloqueo.
module.exports = new EntitySchema({
    name: 'EventoRecord',
    tableName: 'eventos',
    columns: {
        idEvento: { name: 'id_evento', type: 'integer', primary: true },
        nombre: { name: 'nombre', type: 'varchar' },
        descripcion: { name: 'descripcion', type: 'text', nullable: true },
        tipoAmbito: { name: 'tipo_ambito', type: 'varchar' },
        categoria: { name: 'categoria', type: 'varchar', nullable: true },
        idCapilla: { name: 'id_capilla', type: 'integer', nullable: true },
        fecha: { name: 'fecha', type: 'date' },
        horaInicio: { name: 'hora_inicio', type: 'time', nullable: true },
        horaFin: { name: 'hora_fin', type: 'time', nullable: true },
        lugar: { name: 'lugar', type: 'varchar', nullable: true },
        capacidad: { name: 'capacidad', type: 'integer', nullable: true },
        estado: { name: 'estado', type: 'varchar', nullable: true },
        creadoPor: { name: 'creado_por', type: 'integer' }
    }
});

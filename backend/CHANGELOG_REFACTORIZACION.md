# CHANGELOG_REFACTORIZACION.md

**Proyecto:** Sistema de Gestión Parroquial – Parroquia Nuestra Señora de Guadalupe (SyS)
**Alcance:** únicamente la carpeta `backend/`
**Asignatura:** Programación Web (Sexto B, periodo 2026-2) – Unidades I y II del sílabo
**Referencias:** sílabo `syllabusPW_B.pdf`, diapositivas de clase, taller `apihr-hexagonal-taller-transaccion-SALA5` (código + PDF) y `SyS - Backup.sql`

Este archivo es acumulativo: cada etapa agrega sus entradas al final y no se borra el historial anterior.

---

## Convención de identificadores

| Elemento | Significado | Ejemplo |
|---|---|---|
| `REF` | Prefijo fijo: "Refactorización" del backend | `REF` |
| `E{n}` | Número de la etapa del plan aprobado en la que se hizo el cambio (`E0` = análisis, sin cambios de código) | `E2` |
| `{nn}` | Número secuencial del cambio **dentro de la etapa**, de dos dígitos, empezando en `01` | `03` |
| Identificador completo | `REF-E{n}-{nn}` | `REF-E2-03` = tercer cambio de la etapa 2 |
| `Q-{nn}` | Pregunta formulada al equipo, numerada de forma global en todo el documento | `Q-04` |
| `D-{nn}` | Decisión tomada a partir de la respuesta del equipo; usa el mismo número de la pregunta que la origina | `D-04` responde a `Q-04` |
| `P-{nn}` | Pregunta no crítica (de pulido), reunida al cierre en la Etapa 12 | `P-04` |
| `D-P{nn}` | Decisión del equipo sobre una pregunta no crítica; usa el número de su `P` | `D-P04` responde a `P-04` |

Reglas de numeración:
- Un identificador nunca se reutiliza ni se renumera, aunque un cambio se revierta (la reversión se registra como un cambio nuevo).
- Cada entrada `REF` incluye: archivos afectados (ruta dentro de `backend/`), antes/ahora, tecnología o patrón y clase del sílabo, respaldo (diapositiva o taller), motivo, dependencias impactadas y, cuando aplique, preguntas y decisiones relacionadas.

---

## Etapa 0 — Análisis y diagnóstico (10-nov-2026)

**Cambios de código:** ninguno. Esta etapa solo registra el análisis y las preguntas abiertas.

### Preguntas formuladas (pendientes de respuesta)

| ID | Pregunta | Recomendación propuesta |
|---|---|---|
| Q-01 | ¿Mantener ES Modules (`import/export`, como SyS) o convertir a CommonJS (`require`, como el taller)? | Mantener ES Modules |
| Q-02 | ¿Los contratos de respuesta (nombres de campos snake_case, `mensaje`, códigos HTTP) deben quedar idénticos para no tocar el frontend? | Sí, idénticos |
| Q-03 | Manejo centralizado de errores: ¿clases de la Clase 6 (`ErrorNegocio`, `ErrorNoEncontrado`, `ErrorDuplicado`) o `InputError` + `error.status` del taller? | Combinar sin inventar: `InputError` del taller para validación y las tres clases de la Clase 6 para negocio |
| Q-04 | ¿Refactorizar los 23 módulos o un subconjunto? | Todos, empezando por un módulo piloto (Usuarios) |
| Q-05 | ¿Nombres de carpetas del taller (inglés: `domain`, `application`…) o de la diapositiva de semana 1 (español: `dominio`, `aplicacion`…)? | Carpetas del taller; nombres de entidades en español |
| Q-06 | Alcance de TypeORM, dado que la lógica del sistema vive en 90+ funciones PL/pgSQL y 14 triggers | TypeORM solo donde el taller lo usa (DataSource, EntitySchema, migraciones y una transacción); `pg` + funciones `fn_*` para el resto |
| Q-07 | ¿Aplicar soft delete (`deleted_at`)? Cambia el comportamiento: hoy los `fn_eliminar_*` borran físicamente | No aplicarlo salvo que el equipo lo pida para un módulo concreto |
| Q-08 | ¿Qué operaciones con varias escrituras pasan a transacción? (crear/editar evento + eucaristía; cambio de estado de inscrito + historial) | Ambas |
| Q-09 | ¿Qué datos se cachean (Cache-Aside con `Map` y TTL)? | Catálogo de capillas |
| Q-10 | ¿Implementar TPH (herencia en tabla única)? No hay una jerarquía natural evidente en SyS | No implementarlo |
| Q-11 | ¿Agregar pruebas con `node --test` y repositorio falso (Clase 7 / taller)? | Sí, mínimas por módulo piloto |
| Q-12 | ¿Crear `.env.example` y sacar credenciales reales del entregable, como pide el taller? | Sí |

### Decisiones tomadas (respuestas del equipo, 12-nov-2026)

| ID | Decisión |
|---|---|
| D-01 | Convertir **todo** el backend a CommonJS (`require` / `module.exports`), como el taller. |
| D-02 | Los DTO de salida conservan exactamente los nombres de campos (snake_case), `mensaje` y códigos HTTP actuales; el frontend no se toca. |
| D-03 | Errores: `InputError` (taller) para validación y `ErrorNegocio` / `ErrorNoEncontrado` / `ErrorDuplicado` (Clase 6) para negocio, **conservando los códigos HTTP que hoy devuelve cada caso**. |
| D-04 | Se refactorizan los 23 módulos; Usuarios es el módulo piloto. |
| D-05 | Carpetas en inglés como el taller (`domain`, `application`, `infrastructure`, `presentation`, `main`); entidades y archivos de negocio en español. |
| D-07 | No se aplica soft delete: los `fn_eliminar_*` siguen borrando físicamente. |
| D-09 | Caché Cache-Aside (Map + TTL) sobre el catálogo de capillas, con invalidación al crear, editar o eliminar. |
| D-10 | No se implementa TPH. |
| D-11 | Se agregan pruebas con `node --test` y repositorio falso. |
| D-12 | Se crea `.env.example`; el `.env` real no debe ir en la entrega. |

Decisiones sobre el material:

| Tema | Decisión |
|---|---|
| JavaScript en lugar de TypeScript (la diapositiva de semana 1 nombra TypeScript) | Autorizado: JavaScript. |
| Contenedor de inyección manual (sin tsyringe / awilix / NestJS) | Autorizado: contenedor manual. |
| Redis | No se usa; la caché es un `Map` en memoria. |
| FluentValidation | No se usa; validación con esquemas propios (`validateObject`). |
| Protobuf | No se implementa. |
| Outbox, concurrencia optimista/pesimista, niveles de aislamiento | No se implementan. |

### Preguntas que siguen abiertas

| ID | Estado |
|---|---|
| Q-06 | Alcance de TypeORM — el equipo pidió una explicación más clara; se reformuló. Bloquea solo la Etapa 11. |
| Q-08 | Operaciones que pasan a transacción — el equipo pidió una explicación más clara; se reformuló. Bloquea solo las etapas E6 (eventos) y E7 (catequesis). |
| Q-13 | "Toda la parte de las transacciones se aplicará": se interpreta como aplicar las transacciones tal como las trabaja la clase de la semana 8 y el taller (operación atómica con commit/rollback y trazas). Saga y transacciones distribuidas necesitan varios servicios o varias bases de datos y SyS tiene una sola, por lo que no tienen dónde aplicarse. Pendiente de confirmación. |
| Q-14 | Hallazgo durante la verificación: `GET /api/auditoria` devuelve el campo `contrasena_hash` dentro de `detalle` (lo guarda el trigger de auditoría de `usuarios`). Ocultarlo con un DTO de salida (Clase 5) cambiaría la respuesta actual. ¿Se oculta o se deja igual? |

---

## Etapa 1 — Base técnica (12-nov-2026)

**Verificación de la etapa:** se levantaron el backend original y el refactorizado, cada uno contra una copia de `SyS - Backup.sql`, y se compararon 1 277 peticiones (las 115 rutas, con 5 roles y sin token, lecturas, validaciones y escrituras). Respuestas idénticas en código HTTP y cuerpo; las únicas variaciones son las esperadas entre dos ejecuciones distintas (marcas de tiempo y el hash aleatorio de bcrypt).

### REF-E1-01 — Conversión de ES Modules a CommonJS

- **Archivos afectados:** los 100 archivos `.js` de `src/` (`app.js`, `config/`, `database/`, `middlewares/`, `utils/`, `routes/`, `controllers/`, `services/`, `repositories/`) y `package.json`.
- **Antes:** `import … from '…/x.js'` y `export const` / `export default`; `"type": "module"` en `package.json`.
- **Ahora:** `const … = require('…/x')` y un `module.exports` al final de cada archivo; se quitó `"type": "module"`. La lógica de cada función no cambió.
- **Casos particulares:**
  - `src/routes/comunicados.routes.js` exportaba un router por defecto y otro con nombre; ahora exporta `{ comunicadosRoutes, comunicadosAdminRoutes }` y `src/app.js` los recibe así.
  - `src/services/certificadoPdf.service.js` calculaba `__dirname` con `import.meta.url`; en CommonJS `__dirname` ya existe, así que se eliminó ese cálculo (la ruta de las fuentes es la misma).
  - `src/database/connection.js`: `import pg from 'pg'` pasó a `const { Pool } = require('pg')`.
  - `import 'dotenv/config'` pasó a `require('dotenv').config()`.
- **Tecnología / clase del sílabo:** convención de módulos del taller (base para N-Capas y hexagonal, 07/09).
- **Respaldo:** código del taller (`index.js`, `src/app.js` y todos sus módulos usan `require`); PDF del taller, sección "Antes de comenzar" ("JavaScript CommonJS").
- **Motivo:** D-01. Permite copiar los patrones del taller sin traducir la sintaxis.
- **Dependencias impactadas:** todos los imports entre capas. Se comprobó que los 100 archivos cargan y que ningún `require` desestructurado queda indefinido (sin dependencias circulares).
- **Preguntas / decisiones:** Q-01 → D-01.

### REF-E1-02 — Separación de arranque (`index.js`) y construcción de la aplicación (`createApp`)

- **Archivos afectados:** `index.js` (nuevo, en la raíz de `backend/`), `src/app.js`, `package.json`.
- **Antes:** `src/app.js` creaba la aplicación, montaba las rutas y además ejecutaba `app.listen`. Scripts: `node src/app.js`.
- **Ahora:** `src/app.js` exporta `createApp()`, que solo construye y devuelve la aplicación (mismos middlewares y mismas 24 rutas montadas, en el mismo orden). `index.js` carga `.env`, llama a `createApp()`, escucha en `PORT` y verifica la conexión. Scripts: `npm start` → `node index.js`, `npm run dev` → `nodemon index.js`; `"main": "index.js"`.
- **Tecnología / clase del sílabo:** separación de responsabilidades / N-Capas (07/09).
- **Respaldo:** `index.js` y `src/app.js` del taller (función `main()` + `createApp`).
- **Motivo:** dejar listo el punto donde, en etapas posteriores, se conectan el contenedor de dependencias y los middlewares de trazas y errores, igual que en el taller.
- **Dependencias impactadas:** quien arrancaba con `node src/app.js` debe usar `npm start` o `npm run dev`. No se fijó `HOST` a `127.0.0.1` (el taller lo hace solo por su inyección de fallos); el servidor escucha igual que antes.

### REF-E1-03 — Límites del pool de conexiones

- **Archivos afectados:** `src/database/connection.js`.
- **Antes:** `new Pool(dbConfig)` con los valores por defecto de `pg` (máximo 10 conexiones, espera indefinida por una conexión libre).
- **Ahora:** `new Pool({ ...dbConfig, max: 5, connectionTimeoutMillis: 2000, idleTimeoutMillis: 30000 })`.
- **Tecnología / clase del sílabo:** connection pooling (07/10).
- **Respaldo:** `clase-10-pooling-cache-conceptos-diseno` (diap. 8–10); `src/infrastructure/database/postgres-pool.js` del taller (mismos tres valores).
- **Motivo:** acotar el uso de conexiones y fallar rápido en lugar de dejar peticiones esperando sin límite.
- **Dependencias impactadas:** todos los repositorios usan este pool. Único efecto observable: si las 5 conexiones están ocupadas más de 2 segundos, la petición recibe error en vez de quedarse esperando. Las variables de entorno siguen llamándose `DB_*` (no se renombraron a `PG_*` para no obligar a cambiar el `.env` existente).

### REF-E1-04 — Plantilla de configuración `.env.example`

- **Archivos afectados:** `.env.example` (nuevo).
- **Antes:** solo existía `.env`, con credenciales reales.
- **Ahora:** `.env.example` con los mismos nombres de variables y sin secretos. El `.env` del equipo no se modificó.
- **Tecnología / clase del sílabo:** convención de entrega del taller.
- **Respaldo:** `.env.example` del taller; PDF del taller, "Entrega de evidencias" ("Excluir .env, credenciales, node_modules… Incluir .env.example").
- **Motivo:** D-12.
- **Dependencias impactadas:** ninguna en código.

---

## Decisiones registradas el 13-nov-2026

| ID | Decisión |
|---|---|
| D-06 | TypeORM como en el taller: `DataSource`, `EntitySchema`, migraciones y una operación transaccional. El resto de módulos sigue con `pg` llamando a las funciones `fn_*`. |
| D-08 | Pasan a transacción las dos operaciones: evento + eucaristía vinculada, y cambio de estado del inscrito + historial. |
| D-14 | `GET /api/auditoria` dejará de devolver `contrasena_hash`. Se aplica con el DTO de salida del módulo Auditoría (Etapa 9). Es un cambio de respuesta autorizado. |
| — | Etapa 1 confirmada por el equipo. |

Preguntas abiertas:

| ID | Estado |
|---|---|
| Q-13 | El equipo confirmó que SyS no tiene varios servicios ni varias bases y pidió aclarar qué se hará. Aclaración: no se agrega nada nuevo; Saga y transacciones distribuidas quedan fuera, y las transacciones se aplican en los dos casos de D-08. Pendiente solo el visto bueno. |
| Q-15 | Errores inesperados (500): hoy cada endpoint responde `{ mensaje: 'Error al listar …', error: <mensaje interno de la base> }`. Con el middleware centralizado, ¿se responde un mensaje genérico (`Error interno del servidor`, como el taller y la Clase 6) o se conserva el texto actual de cada endpoint? Bloquea el tratamiento de errores desde la Etapa 3. |

---

## Etapa 2 — Trazabilidad y middleware de excepciones (13-nov-2026)

**Verificación de la etapa:** misma comparación de la Etapa 1 (1 277 peticiones contra el backend original, bases restauradas desde `SyS - Backup.sql`): respuestas idénticas. Además se comprobó que cada respuesta lleva la cabecera `X-Request-ID` y que cada petición deja dos líneas de log (`http_started` y `http_finished`) con el mismo `requestId`.

### REF-E2-01 — Trazabilidad por petición

- **Archivos afectados:** `src/infrastructure/observability/trace.js` (nuevo), `src/presentation/http/middleware/request-trace.js` (nuevo), `src/app.js`.
- **Antes:** no existía un identificador por petición ni logs estructurados.
- **Ahora:** `requestTrace` genera un `requestId` (UUID), lo guarda en un `AsyncLocalStorage`, lo devuelve en la cabecera `X-Request-ID` y registra `http_started` y `http_finished` (con estado y duración en ms). `log(evento, datos)` escribe una línea JSON que siempre incluye el `requestId`. Se registra como primer middleware de `createApp()`.
- **Tecnología / clase del sílabo:** ciclo de vida de la petición HTTP y trazabilidad end-to-end (09/09); depuración y trazabilidad (28/10).
- **Respaldo:** `Clase 6`, diap. 9 ("Trazabilidad con TraceMiddleware"); `sem-8-transacciones-observabilidad-conceptos-v2` (segunda parte); taller, archivos `trace.js` y `request-trace.js` (copiados sin cambios) y PDF del taller, pasos de trazas.
- **Motivo:** poder seguir una petición de principio a fin; en etapas posteriores los casos de uso y las transacciones usarán el mismo `log()`.
- **Dependencias impactadas:** `src/app.js`. La consola ahora muestra dos líneas JSON por petición. Las respuestas no cambian, salvo la cabecera adicional.
- **Nota:** la diapositiva usa `uuidv4()` y la cabecera `x-trace-id`; el taller usa `randomUUID()` de Node y `X-Request-ID`. Se siguió el taller por ser la referencia de implementación y no requerir instalar un paquete.

### REF-E2-02 — Excepciones de dominio

- **Archivos afectados:** `src/domain/errors/error-negocio.js`, `src/domain/errors/error-no-encontrado.js`, `src/domain/errors/error-duplicado.js` (nuevos).
- **Antes:** todos los errores eran `new Error('texto')` y cada controlador decidía el código HTTP comparando textos.
- **Ahora:** `ErrorNegocio` (400, `ERROR_NEGOCIO`), `ErrorNoEncontrado` (404, `ERROR_NO_ENCONTRADO`) y `ErrorDuplicado` (409, `ERROR_DUPLICADO`); las dos últimas heredan de la primera.
- **Tecnología / clase del sílabo:** middleware de excepciones (30/09).
- **Respaldo:** `Clase 6`, diap. 12 ("Tipología de Excepciones de Dominio").
- **Motivo:** D-03. Todavía ningún módulo las lanza; se empiezan a usar desde la Etapa 3.
- **Dependencias impactadas:** ninguna por ahora.
- **Nota:** en la diapositiva `ErrorDuplicado('email', valor)` arma el mensaje a partir del campo; aquí el constructor recibe el mensaje completo para poder conservar los textos exactos que hoy ve el frontend (D-02).

### REF-E2-03 — Middleware centralizado de errores

- **Archivos afectados:** `src/presentation/errors/input-error.js`, `src/presentation/middlewares/contract-error-handler.js`, `src/presentation/middlewares/error-handler.js` (nuevos), `src/app.js`.
- **Antes:** no había middleware de errores; un error que escapaba de un controlador lo respondía Express con una página HTML.
- **Ahora:** al final de `createApp()` se registran `contractErrorHandler` (errores de entrada: `InputError`, JSON mal formado, cuerpo demasiado grande) y `errorHandler` (toma `error.status`, o 500 con mensaje genérico, y lo registra con `log('http_error')`). Responden con la clave `mensaje`, que es la que lee el frontend.
- **Tecnología / clase del sílabo:** middleware de excepciones (30/09).
- **Respaldo:** `Clase 6`, diap. 11 ("Control Centralizado: Middleware de Excepciones"); taller, `contract-error-handler.js`, `error-handler.js` e `input-error.js`.
- **Motivo:** tener un único punto de salida para los errores. Los `try/catch` de cada controlador se retiran módulo por módulo desde la Etapa 3, cuando los controladores pasen a clases.
- **Dependencias impactadas:** `src/app.js`.
- **Cambio de comportamiento a validar:** un cuerpo JSON mal formado o mayor a 10 MB sigue devolviendo 400 / 413, pero el cuerpo de la respuesta pasa de la página HTML de Express a JSON (`{ "mensaje": "…", "error": "INVALID_JSON" }`). El frontend no envía JSON mal formado, así que no le afecta.
- **Diferencia con el taller:** el taller responde `{ error: … }`; aquí se usa `{ mensaje: … }` por D-02.

---

## Decisiones registradas el 13-nov-2026 (segunda ronda)

| ID | Decisión |
|---|---|
| D-13 | Transacciones: solo las dos operaciones de D-08 (commit / rollback con trazas `tx_requested`, `tx_committed`, `tx_failed`). Saga y transacciones distribuidas no aplican: SyS tiene una sola base de datos. |
| D-15 | Errores inesperados (status 500): mensaje genérico `{ "mensaje": "Error interno del servidor" }`. El detalle interno queda solo en el log, con el `requestId`. Los errores de negocio conservan textos y códigos. |
| — | El equipo respondió Q-13 y Q-15 tras la entrega de la Etapa 2; se toma como confirmación para iniciar la Etapa 3. |

Preguntas abiertas:

| ID | Pregunta |
|---|---|
| Q-16 | **Hallazgo (fallo existente, no introducido por la refactorización):** el cambio de contraseña desde "Mi perfil" nunca funciona. (1) El frontend no envía `contrasenaActual`, así que el backend siempre responde 400 "Debe ingresar su contraseña actual para cambiar la contraseña". (2) Aunque se enviara, la consulta del usuario se hace sobre `vista_usuarios`, que no trae `contrasena_hash`, y bcrypt falla con "Illegal arguments". Se conservó tal cual. ¿Se corrige el punto 2 en el backend? (El punto 1 requiere tocar el frontend.) |
| Q-17 | El equipo pidió agregar concurrencia si corresponde. Está en el sílabo (26/10) y en `sem-8`, diap. 11–13, solo de forma conceptual; el PDF del taller aclara que su solución no la implementa. Propuesta pendiente de aprobación: concurrencia pesimista (`SELECT … FOR UPDATE`) dentro de las dos transacciones de D-08. Ver el detalle en la respuesta de la Etapa 3. |

---

## Etapa 3 — Módulo piloto Usuarios en arquitectura hexagonal (13-nov-2026)

**Verificación de la etapa:**
- Comparación contra el backend original con bases restauradas desde `SyS - Backup.sql`: 1 297 peticiones (20 casos nuevos de Usuarios: creación válida, rol inválido, correo repetido, contraseña débil, segundo sacerdote, edición, perfil, activar / desactivar, filtro del coordinador).
- Las respuestas se comparan como JSON, sin importar el orden de las claves.
- Diferencias: solo las tres esperadas por D-15 (`/api/usuarios/abc…`: antes 500/400 con el mensaje interno de PostgreSQL; ahora 500 con mensaje genérico) y las marcas de tiempo y hashes aleatorios de auditoría ya conocidos.
- `npm test`: 5 pruebas en verde.

### REF-E3-01 — Entidad de dominio `Usuario` inmutable y regla de contraseña

- **Archivos afectados:** `src/domain/entities/usuario.js`, `src/domain/rules/fortaleza-contrasena.js` (nuevos); `src/services/auth.service.js`.
- **Antes:** los usuarios viajaban como filas de la base (objetos anémicos); `ROLES_VALIDOS` y la validación del rol estaban en `usuarios.service.js`; la regla de fortaleza de contraseña estaba en `auth.service.js` y lanzaba `Error`.
- **Ahora:**
  - `Usuario` valida su id y su rol, queda congelado con `Object.freeze` y expone `Usuario.validarRol()`, que lanza `ErrorNegocio`.
  - La regla de fortaleza vive en el dominio y lanza `ErrorNegocio` con el mismo texto de antes.
  - `auth.service.js` reexporta esa misma función, de modo que hay una sola regla para auth y usuarios.
- **Tecnología / clase del sílabo:** hexagonal, capa de dominio (07/09); records e inmutabilidad (19/10).
- **Respaldo:** `arquitectura-semana1 2026` (capas); `presentation.pptx`, diap. 11–12 (inmutabilidad); taller, `domain/entities/employee.js` (validación en el constructor y `Object.freeze`).
- **Motivo:** las reglas del negocio quedan en el dominio y no dispersas entre controlador y servicio.
- **Dependencias impactadas:** `controllers/auth.controller.js` sigue llamando a `validarFortalezaContrasena` desde `auth.service.js`, sin cambios de respuesta.

### REF-E3-02 — Puertos, Specification y adaptadores PostgreSQL

- **Archivos afectados:** `src/domain/ports/usuario-repository.js`, `src/domain/ports/persona-repository.js`, `src/domain/specifications/usuario-specification.js`, `src/infrastructure/repositories/postgres-usuario-repository.js`, `src/infrastructure/repositories/postgres-persona-repository.js`, `src/infrastructure/mappers/usuario-persistence.mapper.js` (nuevos).
- **Antes:** funciones sueltas en `repositories/usuarios.repository.js`, importadas directamente por los servicios; el filtro de `obtenerUsuariosRepository` se armaba a mano.
- **Ahora:**
  - `UsuarioRepository` (puerto) define el contrato.
  - `PostgresUsuarioRepository` lo implementa con las mismas consultas y las mismas funciones `fn_crear_usuario_con_persona`, `fn_actualizar_usuario`, `fn_actualizar_perfil_usuario` y `fn_cambiar_estado_usuario`, dentro de `ejecutarConAuditoria` igual que antes, para que los triggers de auditoría registren al usuario.
  - Los filtros se expresan con `UsuarioSpecification` y `buildWhereClause`, igual que en el taller.
  - El mapper de persistencia convierte cada fila en `Usuario`.
  - `PersonaRepository` por ahora solo tiene `buscarPorCedula`; el resto llega con el módulo Personas (Etapa 5).
- **Tecnología / clase del sílabo:** hexagonal, puertos y adaptadores (07/09); patrones Repository y Specification (05/10); inversión de dependencias (14/09).
- **Respaldo:** `diapositivas-clase-4-solid-arquitectura-hexagonal-final` (puertos); `Clase 8`, diap. 6, 8 y 9–12 (Repository y Specification); taller, `employee-repository.js`, `employee-specification.js`, `postgres-employee-repository.js` y `employee-persistence.mapper.js`.
- **Motivo:** la aplicación depende de un contrato y no de PostgreSQL; esto permite probar los casos de uso con un repositorio falso (REF-E3-06).
- **Dependencias impactadas:** `repositories/auditoria.repository.js` (se reutiliza `ejecutarConAuditoria`). `repositories/usuarios.repository.js` queda intacto porque lo siguen usando auth, notificaciones, comunicados, inscripciones y solicitudes (ver REF-E3-05).

### REF-E3-03 — Casos de uso CQRS y DTO de salida

- **Archivos afectados:**
  - Lectura: `src/application/use-cases/queries/listar-usuarios.js`, `obtener-usuario-por-id.js`, `obtener-usuario-por-cedula.js`.
  - Escritura: `src/application/use-cases/commands/crear-usuario.js`, `actualizar-usuario.js`, `actualizar-perfil-usuario.js`, `desactivar-usuario.js`, `activar-usuario.js`, `validar-unico-sacerdote.js`.
  - Salida: `src/application/dtos/usuario-response.dto.js`, `src/application/mappers/usuario.mapper.js` (todos nuevos).
- **Antes:** `services/usuarios.service.js` mezclaba lecturas y escrituras; el controlador llamaba además al servicio de notificaciones; las filas se devolvían tal como salían de la base.
- **Ahora:**
  - Un caso de uso por operación, separados en `queries/` y `commands/`, cada uno con `execute()` y sus dependencias por constructor.
  - Las reglas de negocio están en los casos de uso: un solo sacerdote activo, correo único, coordinador limitado a su capilla y valor por defecto `activo = true` al editar.
  - La notificación al coordinador ahora la hace `CrearUsuario`, que la recibe inyectada.
  - `UsuarioResponseDto` es una lista blanca con los mismos nombres de campo de siempre (snake_case, D-02); no puede exponer `contrasena_hash` ni códigos de recuperación.
- **Tecnología / clase del sílabo:** DTO y CQRS (21/09); responsabilidad única (14/09).
- **Respaldo:** `diapositivas-clase-5-dtos-mapeo-cqrs-v4` (DTO, diap. 4–5; CQRS, diap. 7–8); taller, carpetas `application/use-cases/commands` y `queries`, `employee-response.dto.js` y `employee.mapper.js`.
- **Motivo:** separar lectura y escritura y hacer explícito el contrato de salida.
- **Dependencias impactadas:** ninguna fuera del módulo. Las respuestas siguen siendo las mismas.
- **Nota:** el DTO de salida no renombra a camelCase como el ejemplo de la Clase 5, por D-02 (el frontend no se modifica).

### REF-E3-04 — Capa de presentación: DTO de entrada con esquema propio, controlador en clase, rutas por fábrica y contenedor

- **Archivos afectados:**
  - Nuevos: `src/presentation/validation/validar-esquema.js`, `src/presentation/dtos/crear-usuario-input.js`, `actualizar-usuario-input.js`, `actualizar-perfil-input.js`, `src/presentation/errors/con-contexto.js`, `src/presentation/controllers/usuario.controller.js`, `src/presentation/routes/usuario.routes.js`, `src/main/container.js`.
  - Modificados: `src/app.js`, `src/presentation/middlewares/error-handler.js`.
- **Antes:** el controlador de funciones validaba `req.body` a mano, decidía el código HTTP de cada error en su propio `try/catch` y enviaba el `error.message` interno; las rutas importaban las funciones directamente.
- **Ahora:**
  - **Validación de entrada:** cada DTO de entrada valida con un esquema propio (lista blanca de campos, obligatorios y reglas como la cédula) y lanza `InputError` con el mismo texto de antes.
  - **Controlador:** `UsuarioController` es una clase que recibe sus 8 casos de uso por constructor y delega los errores con `next(error)`.
  - **Rutas:** `createUsuarioRoutes(controller)` mantiene las mismas 8 rutas, roles y orden.
  - **Contenedor:** `createContainer()` arma repositorios, `hasher` (bcrypt de `auth.service.js`), notificador, casos de uso y controlador; lo llama `createApp()`.
  - **Errores:** `errorHandler` resuelve todo. Un error de negocio con contexto responde `{ mensaje: <mensaje de la operación>, error: <detalle> }`, igual que antes (por ejemplo, `"Error al crear usuario"` / `"Ya existe un usuario registrado con ese correo"`). Uno sin contexto responde `{ mensaje }`. Un 500 responde el mensaje genérico (D-15).
- **Tecnología / clase del sílabo:** inyección de dependencias y contenedor (28/09); middleware de excepciones (30/09); validación de DTO (19/10).
- **Respaldo:**
  - `diapositivas-clase-7-di-contenedores`, diap. 5–6, y `Clase 6` (contenedor manual).
  - `Clase 6`, diap. 11–12 (excepciones).
  - `presentation.pptx`, diap. 9–10 (validación de DTO).
  - Taller: `main/container.js`, `employee.controller.js`, `employee.routes.js`, `update-salary-input.js` y `validate-object.js`.
- **Motivo:** D-03, D-05, D-15; el controlador ya no conoce repositorios ni el detalle de la base.
- **Dependencias impactadas:** `src/app.js` monta `/api/usuarios` con la fábrica de rutas. `src/middlewares/auth.middleware.js` se sigue usando sin cambios (se refactoriza con Auth en la Etapa 4).
- **Diferencia con el taller:** `validateObject` del taller rechaza campos no declarados; aquí se descartan en silencio para no romper a ningún cliente que envíe campos adicionales (Regla 4). Los mensajes de validación son los del sistema y no los genéricos del taller (D-02).
- **Cambio de comportamiento (autorizado en D-15):** si un error inesperado ocurre al crear, editar, editar el perfil o activar, antes respondía 400 con el texto de PostgreSQL y ahora responde 500 genérico. Ejemplos: un id no numérico como `/api/usuarios/abc/activar`, un `id_capilla` inexistente o el fallo de bcrypt de Q-16.

### REF-E3-05 — Retiro del controlador y rutas antiguos de Usuarios

- **Archivos afectados:** eliminados `src/routes/usuarios.routes.js` y `src/controllers/usuarios.controller.js`; reducido `src/services/usuarios.service.js`.
- **Antes:** `usuarios.service.js` tenía 9 funciones con la lógica del módulo.
- **Ahora:** `usuarios.service.js` conserva solo `obtenerUsuariosService`, `obtenerUsuarioPorIdService` y `obtenerUsuarioPorPersonaService`, marcadas como transitorias, porque `controllers/certificados.controller.js` y `controllers/movimientosFinancieros.controller.js` todavía las importan.
- **Tecnología / clase del sílabo:** acoplamiento y cohesión (14/09).
- **Respaldo:** `diapositivas-clase-3-modularidad-cohesion-y-solid`.
- **Motivo:** evitar dos implementaciones activas del mismo módulo. Los consumidores restantes se migran en sus etapas y entonces se eliminan estas funciones.
- **Dependencias impactadas:** se verificó que los 134 archivos cargan y que no queda ningún `require` hacia un archivo o función eliminada.

### REF-E3-06 — Pruebas con `node --test` y repositorio falso

- **Archivos afectados:** `test/usuarios.test.js`, `src/infrastructure/repositories/fake-usuario-repository.js` (nuevos), `package.json` (script `"test": "node --test test/*.test.js"`).
- **Antes:** no había pruebas automatizadas.
- **Ahora:** 5 pruebas sin base de datos:
  1. Creación de usuario con repositorio falso y notificación a la capilla.
  2. Rechazo de rol inválido, correo repetido, contraseña débil y segundo sacerdote, todos como `ErrorNegocio` 400.
  3. Filtro del coordinador a su propia capilla.
  4. DTO de entrada: obligatorios, cédula y descarte de campos extra.
  5. Inmutabilidad de la entidad y nombres de campo del DTO de salida.
- **Tecnología / clase del sílabo:** inyección de dependencias, sustitución por dobles de prueba (28/09).
- **Respaldo:** `diapositivas-clase-7-di-contenedores` (repositorio falso en memoria); taller, `fake-employee-repository.js` y carpeta `test/`.
- **Motivo:** D-11.
- **Dependencias impactadas:** ninguna.

---

## Decisiones registradas el 13-nov-2026 (tercera ronda)

| ID | Decisión |
|---|---|
| D-16 | Se corrige en el backend el fallo de Q-16: al cambiar la contraseña desde el perfil, la contraseña actual se compara contra el hash real de la tabla `usuarios`. |
| D-17 | Se aplica concurrencia pesimista (`SELECT … FOR UPDATE`) dentro de las dos transacciones de D-08: evento + eucaristía (Etapa 6) y estado del inscrito + historial (Etapa 7). |
| — | Etapa 3 confirmada por el equipo; se pidió continuar con la Etapa 4. |

Revisión del contrato frontend ↔ backend (pedida por el equipo en la respuesta a Q-16):
- Las 110 llamadas HTTP de los servicios del frontend tienen su ruta y método en el backend; ninguna apunta a una ruta inexistente.
- Los campos que envía el frontend en Auth y Usuarios coinciden con los que lee el backend, salvo `contrasenaActual` en "Mi perfil" (Q-16, punto 1, requiere cambiar el frontend).
- Los campos de los demás módulos se revisan en la etapa de cada módulo y se informan ahí.

---

## Etapa 4 — Módulo Auth en arquitectura hexagonal (13-nov-2026)

**Verificación de la etapa:**
- Comparación contra el backend original: 1 320 peticiones, 23 casos nuevos de Auth (login correcto, incorrecto y de correo inexistente; registro con faltantes, cédula inválida, correo repetido 409, cédula repetida 409, contraseña débil, registro nuevo y registro vinculado a una persona ya existente; cédula disponible en sus tres casos; olvidé mi contraseña; restablecer).
- Diferencias: solo las esperadas, descritas en REF-E4-03 y REF-E4-05. El payload del JWT es idéntico (`id_usuario`, `rol`, `id_capilla`, `correo`) y el token generado sirve en el resto de la API.
- Prueba manual de D-16: con la contraseña actual correcta, el perfil se actualiza y la nueva contraseña permite iniciar sesión; con una incorrecta, responde 400 "La contraseña actual es incorrecta". En el original, ambos casos fallaban.
- `npm test`: 9 pruebas en verde.

### REF-E4-01 — Puertos y adaptadores de seguridad (bcrypt y JWT)

- **Archivos afectados:** `src/domain/ports/hasher.js`, `src/domain/ports/token-service.js`, `src/infrastructure/security/bcrypt-hasher.js`, `src/infrastructure/security/jwt-token-service.js` (nuevos); eliminado `src/services/auth.service.js`.
- **Antes:** `auth.service.js` mezclaba bcrypt, JWT, reglas de login y recuperación, e importaba directamente el repositorio y el servicio de correo.
- **Ahora:** dos puertos (`Hasher`, `TokenService`) con sus adaptadores (`BcryptHasher`, `JwtTokenService`). El contenedor crea una instancia de cada uno y la inyecta en los casos de uso. El token lleva los mismos cuatro campos y la misma configuración de `config/jwt.config.js`.
- **Tecnología / clase del sílabo:** hexagonal, puertos y adaptadores (07/09); inversión de dependencias (14/09); inyección de dependencias (28/09).
- **Respaldo:** `diapositivas-clase-4-solid-arquitectura-hexagonal-final` (puertos de salida para servicios externos); `diapositivas-clase-7-di-contenedores`; taller, `domain/ports` y `main/container.js`.
- **Motivo:** los casos de uso no dependen de bcrypt ni de jsonwebtoken y se prueban con dobles (REF-E4-06).
- **Dependencias impactadas:** `src/main/container.js`; el `hasher` de Usuarios (Etapa 3), que antes eran funciones de `auth.service.js`, ahora es `BcryptHasher`.

### REF-E4-02 — Middleware de autenticación en la capa de presentación

- **Archivos afectados:** `src/presentation/middlewares/auth.middleware.js` (nuevo); eliminado `src/middlewares/auth.middleware.js`; actualizado el `require` en los 20 archivos de `src/routes/` y en `src/presentation/routes/usuario.routes.js`.
- **Antes:** `src/middlewares/auth.middleware.js` verificaba el token llamando directamente a `jsonwebtoken`.
- **Ahora:** el mismo middleware (`verificarToken`, `autorizarRoles`, mismos mensajes y códigos 401/403) vive junto a los demás middlewares HTTP y verifica con `JwtTokenService`.
- **Tecnología / clase del sílabo:** ciclo de vida de la petición HTTP y middleware (09/09); N-Capas (07/09).
- **Respaldo:** taller, `src/presentation/middlewares` y `src/presentation/http/middleware` (los middlewares HTTP pertenecen a la presentación).
- **Motivo:** un solo lugar para los middlewares y una sola implementación de JWT.
- **Dependencias impactadas:** las 20 rutas antiguas solo cambian la ruta del `require`; el comportamiento es idéntico (verificado en la comparación con los 5 roles y sin token).

### REF-E4-03 — Casos de uso de autenticación (CQRS)

- **Archivos afectados:** `src/application/use-cases/commands/iniciar-sesion.js`, `registrar-laico.js`, `solicitar-recuperacion.js`, `restablecer-contrasena.js`, `src/application/use-cases/queries/verificar-cedula-disponible.js` (nuevos).
- **Antes:** la lógica estaba repartida entre `auth.controller.js` (registro, cédula disponible, aviso de cuenta inactiva) y `auth.service.js` (login, recuperación).
- **Ahora:** un caso de uso por operación, con sus dependencias inyectadas (repositorios, `hasher`, `tokenService`, notificadores y envío de correo), y las mismas reglas en el mismo orden:
  - el aviso al Sacerdote solo cuando la contraseña es correcta y la cuenta está inactiva;
  - en el registro: correo repetido, luego cédula repetida, luego vínculo con la persona existente, luego fortaleza de la contraseña;
  - el código de recuperación de 6 dígitos con 15 minutos de vigencia;
  - restablecer valida la fortaleza antes de consultar.
  - Los duplicados del registro se lanzan como `ErrorDuplicado` (409), que es el código que ya devolvían.
- **Tecnología / clase del sílabo:** CQRS (21/09); responsabilidad única (14/09); excepciones de dominio (30/09).
- **Respaldo:** `diapositivas-clase-5-dtos-mapeo-cqrs-v4`, diap. 7–8; `Clase 6`, diap. 12 (el ejemplo de la diapositiva es justamente `ErrorDuplicado` para un correo ya registrado); taller, `application/use-cases`.
- **Motivo:** sacar la lógica del controlador y del servicio mixto.
- **Dependencias impactadas:** `services/notificaciones.service.js` y `services/mailer.service.js` se inyectan como funciones sin cambios.
- **Cambio de comportamiento:** en "restablecer contraseña", una contraseña débil respondía **500** con `{ mensaje: "Error al restablecer la contraseña", error: "La contraseña debe tener: …" }`. Ahora responde **400** con exactamente el mismo cuerpo. Con D-15, mantener el 500 habría reemplazado ese mensaje por el genérico, y el usuario ya no sabría qué corregir; se clasificó como lo que es, un error de validación de negocio. El frontend ya valida la fortaleza antes de enviar, así que en uso normal no se ve.

### REF-E4-04 — DTO de entrada, controlador, rutas y contenedor de Auth

- **Archivos afectados:**
  - Nuevos: `src/presentation/dtos/auth-inputs.js`, `src/presentation/controllers/auth.controller.js`, `src/presentation/routes/auth.routes.js`.
  - Modificados: `src/main/container.js`, `src/app.js`, `src/presentation/errors/con-contexto.js`.
  - Eliminados: `src/controllers/auth.controller.js`, `src/routes/auth.routes.js`.
- **Antes:** controlador de funciones que validaba a mano y armaba cada respuesta de error.
- **Ahora:**
  - Cuatro esquemas de entrada (login, registro, olvidé, restablecer) con los mismos mensajes de campos obligatorios y de cédula.
  - `AuthController` como clase con 5 casos de uso inyectados.
  - `createAuthRoutes()` con las mismas 5 rutas públicas.
  - "Olvidé mi contraseña" sigue respondiendo siempre el mismo mensaje y, si falla el envío del correo, lo registra con `log('recuperacion_fallida')` en vez de `console.error`.
  - `conContexto` solo agrega el mensaje de la operación a los `ErrorNegocio` de status 400; `ErrorNoEncontrado` y `ErrorDuplicado` responden con su propio mensaje, como antes.
- **Tecnología / clase del sílabo:** DTO y validación (21/09, 19/10); inyección de dependencias (28/09); middleware de excepciones (30/09); trazabilidad (09/09).
- **Respaldo:** `presentation.pptx`, diap. 9–10; `diapositivas-clase-7-di-contenedores`; `Clase 6`, diap. 9 y 11–12; taller, `employee.controller.js`, `employee.routes.js` y `trace.js`.
- **Motivo:** mismo patrón que el módulo piloto.
- **Dependencias impactadas:** `src/app.js` monta `/api/auth` con la fábrica de rutas.

### REF-E4-05 — Credenciales fuera de la entidad y retiro del repositorio antiguo

- **Archivos afectados:**
  - Modificados: `src/domain/ports/usuario-repository.js`, `src/infrastructure/repositories/postgres-usuario-repository.js`, `src/infrastructure/mappers/usuario-persistence.mapper.js`, `src/repositories/usuarios.repository.js`.
  - Nuevos métodos en `src/infrastructure/repositories/fake-usuario-repository.js`.
- **Antes:**
  - El login devolvía la fila completa de `usuarios` después de borrar a mano tres campos (`delete usuario.contrasena_hash`, …).
  - El repositorio antiguo tenía 12 funciones.
- **Ahora:**
  - El puerto suma 4 operaciones: `buscarCredencialesPorCorreo`, `buscarCredencialesPorId`, `guardarCodigoRecuperacion` y `actualizarContrasenaYLimpiarCodigo` (estas dos llaman a las mismas funciones `fn_*`).
  - Las credenciales viajan en un objeto aparte (`toCredenciales`: usuario, hash y código de recuperación). La entidad `Usuario` y su DTO nunca reciben hashes.
  - El repositorio antiguo queda con 4 consultas, marcadas como transitorias, que todavía usan notificaciones, comunicados, inscripciones y solicitudes.
- **Tecnología / clase del sílabo:** Repository (05/10); DTO de salida (21/09).
- **Respaldo:** `Clase 8`, diap. 6 y 8; `diapositivas-clase-5-dtos-mapeo-cqrs-v4`, diap. 4–5 (no exponer datos internos).
- **Motivo:** imposibilitar que un hash llegue a una respuesta.
- **Dependencias impactadas:** se verificó que ningún archivo usa las 8 funciones retiradas y que los 143 archivos cargan sin `require` indefinidos.
- **Cambio en la respuesta (amparado en D-02, DTO como lista blanca):** el objeto `usuario` del login ya no incluye `"token": null`. Ese valor era la columna `usuarios.token`, que nunca se escribe (está vacía en las 28 filas del respaldo) y que el frontend no lee (usa el `token` del nivel superior de la respuesta).

### REF-E4-06 — Corrección del cambio de contraseña en el perfil (D-16)

- **Archivos afectados:** `src/application/use-cases/commands/actualizar-perfil-usuario.js`.
- **Antes:** buscaba al usuario en `vista_usuarios` (sin `contrasena_hash`) y bcrypt fallaba con "Illegal arguments". El cambio de contraseña desde el perfil nunca funcionaba.
- **Ahora:** obtiene las credenciales con `buscarCredencialesPorId` y compara contra el hash real.
- **Tecnología / clase del sílabo:** Repository (05/10).
- **Respaldo:** `Clase 8`, diap. 6 y 8.
- **Motivo:** D-16.
- **Dependencias impactadas:** ninguna. **Pendiente en el frontend:** `mi-perfil.ts` debe enviar `contrasenaActual` en `editarPerfil()`; sin ese cambio el backend sigue respondiendo "Debe ingresar su contraseña actual para cambiar la contraseña".

### REF-E4-07 — Pruebas de Auth

- **Archivos afectados:** `test/auth.test.js` (nuevo), `src/infrastructure/repositories/fake-usuario-repository.js`.
- **Antes:** sin pruebas de autenticación.
- **Ahora:** 4 pruebas con repositorio falso, hasher falso y generador de tokens falso:
  1. Login correcto.
  2. Credenciales incorrectas, y aviso al Sacerdote solo por cuenta inactiva.
  3. Correo y cédula repetidos como `ErrorDuplicado` 409.
  4. Validación previa al restablecer y cédula inválida en el registro.
- **Tecnología / clase del sílabo:** inyección de dependencias y dobles de prueba (28/09).
- **Respaldo:** `diapositivas-clase-7-di-contenedores`; taller, carpeta `test/`.
- **Motivo:** D-11.
- **Dependencias impactadas:** ninguna.

---

## Cambio fuera del backend autorizado por el equipo (13-nov-2026)

### REF-E4-08 — Frontend: "Mi perfil" envía la contraseña actual

- **Archivos afectados (frontend, fuera de la carpeta `backend/`):** `frontend/src/app/pages/mi-perfil/mi-perfil.ts`, `frontend/src/app/services/usuarios.service.ts`.
- **Antes:** al guardar el perfil solo se enviaba la nueva contraseña; el backend respondía siempre "Debe ingresar su contraseña actual para cambiar la contraseña" (Q-16, punto 1).
- **Ahora:**
  - La interfaz `PerfilUsuario` incluye `contrasenaActual?`.
  - `guardar()` envía `contrasenaActual` solo cuando se está cambiando la contraseña. Si no se cambia, el cuerpo es el mismo de antes.
  - Se actualizó el comentario que decía que el backend no verificaba la contraseña actual.
- **Tecnología / clase del sílabo:** no aplica (corrección de contrato entre frontend y backend).
- **Respaldo:** contrato del endpoint `PUT /api/usuarios/:id/perfil` (REF-E3-04 y REF-E4-06).
- **Motivo:** el equipo pidió el cambio al confirmar la Etapa 4. Junto con D-16, el cambio de contraseña desde el perfil queda funcionando.
- **Verificación:** el frontend compila con `ng build` sin errores; la ruta del backend se probó en la Etapa 4.
- **Dependencias impactadas:** ninguna; el formulario ya tenía el campo `contrasenaActual`.

---

## Etapa 5 — Módulos Capillas y Personas (13-nov-2026)

Etapa 4 confirmada por el equipo.

**Verificación de la etapa:**
- Comparación contra el backend original: 1 339 peticiones, 19 casos nuevos (crear, editar con y sin `activa`, y eliminar capilla; registrar persona con cédula mal formada, sin apellidos, con cédula repetida y nueva, con y sin teléfono; editar y eliminar persona).
- Diferencias: solo errores inesperados (500) que ahora usan el mensaje genérico (D-15):
  - ids no numéricos (`/abc`);
  - crear una capilla sin dirección (la columna es `NOT NULL`);
  - eliminar una capilla o una persona que todavía están referenciadas.
- Ninguna pantalla del frontend llama a crear o eliminar capillas ni a eliminar personas.
- `npm test`: 13 pruebas en verde.

**Revisión del frontend:** el frontend usa de Capillas solo las consultas (`GET`). De Personas usa consultas y `POST` con `cedula`, `nombres`, `apellidos` y `telefono`, los mismos campos que lee el backend. No hay incompatibilidades.

### REF-E5-01 — Entidades `Capilla` y `Persona`

- **Archivos afectados:** `src/domain/entities/capilla.js`, `src/domain/entities/persona.js` (nuevos).
- **Antes:** las filas de `vista_capillas` y `vista_persona` viajaban tal cual; las reglas para registrar una persona (cédula de 10 dígitos, nombres y apellidos) estaban en `personas.service.js` y lanzaban `Error`.
- **Ahora:** ambas entidades validan su id y quedan congeladas. `Persona.validarNueva()` contiene esas reglas, con los mismos mensajes, y lanza `ErrorNegocio`.
- **Tecnología / clase del sílabo:** dominio (07/09); inmutabilidad (19/10).
- **Respaldo:** `presentation.pptx`, diap. 11–12; taller, `domain/entities/employee.js`.
- **Motivo:** las reglas de la persona pertenecen al dominio.
- **Dependencias impactadas:** ninguna.

### REF-E5-02 — Puertos y adaptadores PostgreSQL de Capillas y Personas

- **Archivos afectados:**
  - Nuevos: `src/domain/ports/capilla-repository.js`, `src/infrastructure/repositories/postgres-capilla-repository.js`, `src/infrastructure/mappers/capilla-persistence.mapper.js`, `src/infrastructure/mappers/persona-persistence.mapper.js`, `src/infrastructure/repositories/fake-persona-repository.js`.
  - Ampliados: `src/domain/ports/persona-repository.js`, `src/infrastructure/repositories/postgres-persona-repository.js`.
  - Ajustados: `src/application/use-cases/commands/crear-usuario.js`, `registrar-laico.js`.
- **Antes:** funciones sueltas en `repositories/capillas.repository.js` y `repositories/personas.repository.js`. El puerto de personas de la Etapa 3 solo buscaba por cédula y devolvía la fila.
- **Ahora:** dos puertos completos (listar, buscar, crear, actualizar, eliminar) con adaptadores que usan las mismas vistas y las mismas funciones `fn_crear_*`, `fn_actualizar_*` y `fn_eliminar_*`, y devuelven entidades.
- **Tecnología / clase del sílabo:** hexagonal (07/09); Repository (05/10); inversión de dependencias (14/09).
- **Respaldo:** `diapositivas-clase-4-solid-arquitectura-hexagonal-final`; `Clase 8`, diap. 6 y 8; taller, `postgres-employee-repository.js` y `employee-persistence.mapper.js`.
- **Motivo:** mismo patrón que Usuarios.
- **Dependencias impactadas:** `CrearUsuario` y `RegistrarLaico` leían `personaExistente.id_persona` y ahora leen `personaExistente.idPersona`, porque el puerto devuelve la entidad. `VerificarCedulaDisponible` lee `nombres`, `apellidos` y `telefono`, que se llaman igual en la entidad. Comprobado por la comparación: registro vinculado a una persona existente y cédula disponible con persona previa.

### REF-E5-03 — Casos de uso CQRS y DTOs de salida

- **Archivos afectados:**
  - Consultas: `src/application/use-cases/queries/listar-capillas.js`, `obtener-capilla-por-id.js`, `listar-personas.js`, `obtener-persona-por-id.js`, `obtener-persona-por-cedula.js`.
  - Comandos: `src/application/use-cases/commands/crear-capilla.js`, `actualizar-capilla.js`, `eliminar-capilla.js`, `registrar-persona.js`, `actualizar-persona.js`, `eliminar-persona.js`.
  - Salida: `src/application/dtos/capilla-response.dto.js`, `persona-response.dto.js`, `src/application/mappers/capilla.mapper.js`, `persona.mapper.js` (todos nuevos).
- **Antes:** `capillas.service.js` y `personas.service.js` mezclaban lecturas y escrituras.
- **Ahora:**
  - Un caso de uso por operación, con las mismas reglas: al editar una capilla, `activa` vale `true` si no se envía; al registrar una persona con una cédula existente, se devuelve la existente sin duplicarla, y el teléfono es `null` por defecto.
  - Los DTOs de salida son listas blancas con los mismos nombres de campo (D-02).
- **Tecnología / clase del sílabo:** DTO y CQRS (21/09).
- **Respaldo:** `diapositivas-clase-5-dtos-mapeo-cqrs-v4`, diap. 4–5 y 7–8; taller, `application/use-cases` y `application/dtos`.
- **Motivo:** mismo patrón que Usuarios.
- **Dependencias impactadas:** ninguna.

### REF-E5-04 — DTOs de entrada, controladores, rutas y contenedor

- **Archivos afectados:**
  - Nuevos: `src/presentation/dtos/capilla-inputs.js`, `persona-inputs.js`, `src/presentation/controllers/capilla.controller.js`, `persona.controller.js`, `src/presentation/routes/capilla.routes.js`, `persona.routes.js`.
  - Modificados: `src/main/container.js`, `src/app.js`.
  - Eliminados: `src/routes/capillas.routes.js`, `src/routes/personas.routes.js`, `src/controllers/capillas.controller.js`, `src/controllers/personas.controller.js`, `src/services/capillas.service.js`.
- **Antes:** controladores de funciones con un `try/catch` y una respuesta de error en cada operación.
- **Ahora:**
  - Esquemas de entrada con los mismos mensajes ("El nombre es obligatorio", "Los campos nombres y apellidos son obligatorios").
  - Controladores como clases con sus casos de uso inyectados.
  - Las mismas rutas y roles: las consultas de capillas siguen siendo públicas, `POST /api/personas` sigue abierto a cualquier usuario autenticado y el resto de Personas queda para Sacerdote.
  - Los errores de dominio al registrar una persona responden `{ mensaje: "Error al registrar persona", error: <detalle> }`, como antes.
- **Tecnología / clase del sílabo:** validación de DTO (19/10); inyección de dependencias (28/09); middleware de excepciones (30/09).
- **Respaldo:** `presentation.pptx`, diap. 9–10; `diapositivas-clase-7-di-contenedores`; `Clase 6`, diap. 11–12; taller, `employee.controller.js`, `employee.routes.js` y `main/container.js`.
- **Motivo:** mismo patrón que Usuarios.
- **Dependencias impactadas:** `src/app.js` monta `/api/capillas` y `/api/personas` con sus fábricas de rutas.

### REF-E5-05 — Repositorios y servicios antiguos reducidos a lo transitorio

- **Archivos afectados:** `src/repositories/capillas.repository.js`, `src/repositories/personas.repository.js`, `src/services/personas.service.js`.
- **Antes:** 5 funciones de capillas, 6 de personas y 6 en el servicio de personas.
- **Ahora:** quedan solo las que todavía importan otros módulos, marcadas como transitorias:
  - `obtenerCapillaPorIdRepository` (Eventos, Etapa 6);
  - `obtenerPersonaPorIdRepository` y `obtenerPersonaPorCedulaRepository` (Catequesis, Etapa 7);
  - `obtenerPersonaPorIdService` (Certificados, Etapa 8).
- **Tecnología / clase del sílabo:** acoplamiento y cohesión (14/09).
- **Respaldo:** `diapositivas-clase-3-modularidad-cohesion-y-solid`.
- **Motivo:** evitar dos implementaciones activas del mismo módulo.
- **Dependencias impactadas:** se verificó que los 166 archivos cargan sin `require` indefinidos.
- **Nota sobre la caché (D-09):** la caché del catálogo de capillas se aplica en la Etapa 10, como indica el plan aprobado; por eso esta etapa no la incluye.

### REF-E5-06 — Pruebas de Capillas y Personas

- **Archivos afectados:** `test/capillas-personas.test.js` (nuevo).
- **Antes:** sin pruebas de estos módulos.
- **Ahora:** 4 pruebas:
  1. Reglas de dominio de la persona, con sus mensajes.
  2. No duplicar una cédula y teléfono nulo por defecto (con repositorio falso).
  3. Valor por defecto de `activa`.
  4. Inmutabilidad, DTO de salida y validación de entrada.
- **Tecnología / clase del sílabo:** inyección de dependencias y dobles de prueba (28/09).
- **Respaldo:** `diapositivas-clase-7-di-contenedores`; taller, carpeta `test/`.
- **Motivo:** D-11.
- **Dependencias impactadas:** ninguna.

---

## Indicación del equipo (13-nov-2026)

El equipo confirmó la Etapa 5 y pidió avanzar con las etapas siguientes sin esperar confirmación entre una y otra. Solo se detiene el trabajo ante preguntas críticas, es decir, las que afectan a etapas posteriores. Las dudas que solo pulen el programa se reúnen al final, en la sección "Preguntas no críticas pendientes".

---

## Etapa 6 — Eucaristías, Eventos e Intenciones de misa; primera transacción y concurrencia pesimista (13-nov-2026)

**Verificación de la etapa:**
- **Comparación contra el original:** 1 389 peticiones, 50 casos nuevos. Cubren eucaristías (obligatorios, fecha pasada, horas invertidas, "Realizada" futura, creación, duplicado, edición y eliminación), eventos (alcance del Coordinador, estado inválido, fecha pasada, horas, creación con y sin eucaristía, duplicado de eucaristía, cambio de categoría que borra y recrea la eucaristía, eliminación por Coordinador y por Sacerdote) e intenciones (validaciones, tipo inválido, asignación, reasignación, rechazo y notificaciones generadas).
- **Diferencias:** solo errores inesperados que ahora devuelven 500 genérico (D-15): ids no numéricos, `id_capilla` inexistente y claves foráneas.
- **Prueba de rollback (manual):** un evento de categoría Eucaristia sin hora de inicio hace fallar la segunda escritura (`eucaristias.hora_inicio` es `NOT NULL`).
  - Original: el evento queda guardado sin su eucaristía y responde 403 con el texto de PostgreSQL.
  - Refactorizado: no se guarda nada y responde 500. El log muestra `evento_escrito_pendiente` → `tx_failed` (código 23502) con el mismo `requestId`.
- **Prueba de concurrencia (manual):** una sesión externa bloquea el evento 17 y lo mueve a la capilla 2; mientras tanto, un Coordinador de la capilla 1 envía su edición, y a los 3 segundos la sesión confirma.
  - Original: la edición espera, sobrescribe el cambio y el evento vuelve a la capilla 1 (actualización perdida y salto de la regla de alcance).
  - Refactorizado: la edición espera, lee el evento ya en la capilla 2 y responde 403 "El coordinador solo puede gestionar eventos de su propia capilla"; el cambio externo se conserva.
- `npm test`: 19 pruebas en verde.

**Revisión del frontend:** el frontend envía a eucaristías, eventos e intenciones los mismos campos que lee el backend (`id_capilla, dia_semana, fecha, hora_inicio, hora_fin, id_sacerdote, estado`; los campos de eventos; `nombre_mencionar, tipo, fecha_deseada, id_eucaristia`). No hay incompatibilidades.

### REF-E6-01 — Piezas compartidas: `ErrorPermiso`, `conContexto` por tipo, `withTransaction` y validación de fechas

- **Archivos afectados:**
  - Nuevos: `src/domain/errors/error-permiso.js`, `src/infrastructure/database/with-transaction.js`, `src/presentation/validation/fechas.js`.
  - Modificado: `src/presentation/errors/con-contexto.js`.
- **Antes:**
  - Los controladores decidían el status comparando textos (`error.message?.includes('Ya hay una eucaristía') ? 409 : 403`).
  - Las comprobaciones de fecha estaban copiadas en cada controlador.
  - `conContexto` decidía por status.
- **Ahora:**
  - `ErrorPermiso` (403) es un subtipo de `ErrorNegocio` para las reglas de alcance.
  - `conContexto(error, mensaje, tipos)` agrega el mensaje de la operación solo a las clases indicadas, para reproducir la forma exacta de respuesta de cada operación original.
  - `withTransaction` se copió del taller sin cambios.
  - `fechas.js` reúne `esAnteriorAHoy`, `esHoy`, `esFutura` y `horaYaPaso`, con la misma lógica de hora local de antes.
- **Tecnología / clase del sílabo:** middleware de excepciones (30/09); transacciones ACID (26/10); validación de DTO (19/10).
- **Respaldo:**
  - `Clase 6`, diap. 12: `ErrorNegocio` es la "clase base" y los subtipos fijan su status. `ErrorPermiso` sigue esa misma jerarquía; ver P-01 en "Preguntas no críticas pendientes".
  - Taller, `infrastructure/database/with-transaction.js`.
  - `presentation.pptx`, diap. 9–10.
- **Motivo:** quitar la lógica de status por texto y preparar la unidad de trabajo.
- **Dependencias impactadas:** `usuario.controller.js`, `auth.controller.js` y `persona.controller.js` usan `conContexto` con su valor por defecto (`[ErrorNegocio]`), que equivale al comportamiento anterior; se comprobó con la comparación completa.

### REF-E6-02 — Generador de código repetitivo (herramienta de trabajo, no se entrega)

- **Archivos afectados:** ninguno del backend; es un script auxiliar fuera del proyecto.
- **Antes / ahora:** desde esta etapa, la entidad, el mapper de persistencia, el DTO de salida y su mapper de cada módulo se generan con la misma plantilla de Usuarios y Personas (entidad congelada con validación de id; DTO como lista blanca en snake_case que omite los campos que la consulta no trae) y luego se completan a mano con las reglas de cada módulo.
- **Motivo:** Regla 3 (coherencia): 20 módulos con el mismo patrón exacto.
- **Tecnología / respaldo / dependencias:** no aplica; se deja constancia por trazabilidad.

### REF-E6-03 — Módulo Eucaristías

- **Archivos afectados:**
  - Dominio: `src/domain/entities/eucaristia.js` (con `diaSemanaDeFecha`), `src/domain/specifications/eucaristia-specification.js`, `src/domain/ports/eucaristia-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-eucaristia-repository.js`, `src/infrastructure/mappers/eucaristia-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/eucaristia-response.dto.js`, `src/application/mappers/eucaristia.mapper.js`, `src/application/use-cases/queries/listar-eucaristias.js`, `obtener-eucaristia-por-id.js`, `src/application/use-cases/commands/crear-eucaristia.js`, `actualizar-eucaristia.js`, `validar-eucaristia-no-duplicada.js`, `marcar-eucaristias-realizadas.js`, `eliminar-eucaristia.js`.
  - Presentación: `src/presentation/dtos/eucaristia-inputs.js`, `src/presentation/controllers/eucaristia.controller.js`, `src/presentation/routes/eucaristia.routes.js`.
  - Eliminados: `src/routes/eucaristias.routes.js`, `src/controllers/eucaristias.controller.js`, `src/services/eucaristias.service.js`, `src/repositories/eucaristias.repository.js`.
- **Antes:** el controlador validaba fechas y horas, y respondía 409 ante cualquier error al crear o editar, incluidos los de la base.
- **Ahora:**
  - Las comprobaciones previas del controlador (obligatorios, fecha no pasada, hora posterior a la actual si es hoy, inicio antes de fin, no "Realizada" en el futuro) son reglas del DTO de entrada, con los mismos mensajes y el mismo orden.
  - El horario duplicado es `ErrorDuplicado` (409) y conserva su cuerpo `{ mensaje: "Error al crear horario de eucaristía", error: … }`.
  - Los filtros se resuelven con Specification.
  - El repositorio acepta el pool o un cliente de transacción y agrega `buscarPorIdEventoParaActualizar` (`FOR UPDATE`) para la unidad de trabajo de eventos.
- **Tecnología / clase del sílabo:** hexagonal (07/09); SOLID (14/09); DTO/CQRS (21/09); DI (28/09); excepciones (30/09); Repository/Specification (05/10); inmutabilidad y validación de DTO (19/10).
- **Respaldo:** `arquitectura-semana1 2026`; `diapositivas-clase-4-solid-arquitectura-hexagonal-final`; `diapositivas-clase-5-dtos-mapeo-cqrs-v4`; `diapositivas-clase-7-di-contenedores`; `Clase 6`, diap. 11–12; `Clase 8`, diap. 6–12; `presentation.pptx`, diap. 9–12; código del taller.
- **Motivo:** refactorización del módulo.
- **Dependencias impactadas:** Intenciones (consulta la eucaristía asignada) y Eventos (sincroniza la eucaristía vinculada) usan ahora este repositorio. Nadie más usaba los archivos eliminados.
- **Cambio de comportamiento (D-15):** un error de la base al crear o editar (por ejemplo, una capilla inexistente) respondía 409 con el texto de PostgreSQL; ahora responde 500 genérico.

### REF-E6-04 — Módulo Eventos con unidad de trabajo transaccional (D-08) y concurrencia pesimista (D-17)

- **Archivos afectados:**
  - Dominio: `src/domain/entities/evento.js`, `src/domain/specifications/evento-specification.js`, `src/domain/ports/evento-repository.js`, `src/domain/ports/eventos-transaction.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-evento-repository.js`, `src/infrastructure/mappers/evento-persistence.mapper.js`, `src/infrastructure/transactions/pg-eventos-transaction.js`.
  - Aplicación: `src/application/dtos/evento-response.dto.js`, `src/application/mappers/evento.mapper.js`, `src/application/use-cases/queries/listar-eventos.js`, `obtener-evento-por-id.js`, `src/application/use-cases/commands/crear-evento.js`, `actualizar-evento.js`, `eliminar-evento.js`, `reglas-evento.js`.
  - Presentación: `src/presentation/dtos/evento-inputs.js`, `src/presentation/controllers/evento.controller.js`, `src/presentation/routes/evento.routes.js`.
  - Eliminados: `src/routes/eventos.routes.js`, `src/controllers/eventos.controller.js`, `src/services/eventos.service.js`, `src/repositories/eventos.repository.js`, `src/repositories/capillas.repository.js` (su única consulta transitoria era para Eventos; ahora se usa `CapillaRepository`).
- **Antes:**
  - El evento se guardaba con `pool.query` y, en otra llamada independiente, se creaba, actualizaba o borraba la eucaristía vinculada.
  - El evento existente se leía sin bloqueo, así que dos ediciones simultáneas podían pisarse.
  - Cualquier error respondía 403, salvo el de eucaristía duplicada (409).
- **Ahora:**
  - **Unidad de trabajo:** el puerto `EventosTransaction.run(trabajo)` y su adaptador `PgEventosTransaction` (`withTransaction` del taller) entregan al caso de uso los repositorios de evento y eucaristía conectados al mismo cliente. Crear, actualizar y eliminar ocurren en una sola transacción, con trazas `tx_requested`, `tx_committed` y `tx_failed`, y en el caso de uso `evento_escrito_pendiente`, `eucaristia_sincronizada_pendiente` y `evento_bloqueado`.
  - **Concurrencia pesimista:** al actualizar o eliminar, el evento se lee con `SELECT … FROM eventos … FOR UPDATE` antes de validar el alcance del Coordinador y el duplicado; la eucaristía vinculada también se bloquea antes de modificarla.
  - **Errores:** alcance (`ErrorPermiso` 403) y duplicado (`ErrorDuplicado` 409), con el mismo cuerpo `{ mensaje: detalle, error: detalle }`. Al eliminar, el alcance responde `{ mensaje: "Error al eliminar evento", error: … }` como antes.
  - **Notificación:** el aviso al Sacerdote cuando un Coordinador crea un evento de capilla se envía después del commit.
- **Tecnología / clase del sílabo:** ACID y concurrencia pesimista (26/10); trazabilidad de la operación (28/10); además de todo lo listado en REF-E6-03.
- **Respaldo:**
  - `sem-8-transacciones-observabilidad-conceptos-v2`: diap. 4–5 (ACID; atomicidad: "el resultado abarca la unidad de trabajo completa"); diap. 12–13 (concurrencia pesimista: "adquiere bloqueos", conflicto "espera o fallo"); diap. 27–30 (trazas, span e identificador común).
  - Taller: `TypeOrmSalaryTransaction.run` (patrón de adaptador transaccional con logs `tx_*`) y `with-transaction.js`.
  - PDF del taller, pasos 4–6.
- **Motivo:** D-08, D-13 y D-17.
- **Dependencias impactadas:** `src/main/container.js` crea un único `PgEventosTransaction`.
- **Cambio de comportamiento (autorizado en D-08 y D-15):** si una de las dos escrituras falla, ya no queda un evento a medias y la respuesta es 500 genérico (antes era 403 con el texto de la base).
- **Nota:** la creación no bloquea filas, porque todavía no existen. La validación de duplicado al crear queda igual que antes y en la Etapa 11 se migra este mismo puerto a TypeORM (D-06).

### REF-E6-05 — Módulo Intenciones de misa

- **Archivos afectados:**
  - Dominio: `src/domain/entities/intencion-misa.js` (con `validarTipo` y `tieneMisaAsignada`), `src/domain/specifications/intencion-misa-specification.js`, `src/domain/ports/intencion-misa-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-intencion-misa-repository.js`, `src/infrastructure/mappers/intencion-misa-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/intencion-misa-response.dto.js`, `src/application/mappers/intencion-misa.mapper.js`, `src/application/use-cases/queries/listar-intenciones-misa.js`, `obtener-intencion-misa-por-id.js`, `src/application/use-cases/commands/registrar-intencion-misa.js`, `asignar-intencion-misa.js`, `rechazar-intencion-misa.js`, `eliminar-intencion-misa.js`.
  - Presentación: `src/presentation/dtos/intencion-misa-inputs.js`, `src/presentation/controllers/intencion-misa.controller.js`, `src/presentation/routes/intencion-misa.routes.js`.
  - Eliminados: los cuatro archivos antiguos de `intencionesMisa`.
- **Antes:** el controlador armaba los mensajes de notificación, formateaba la fecha de la misa y consultaba el servicio de eucaristías.
- **Ahora:**
  - Asignar y rechazar son casos de uso que reciben el repositorio de eucaristías y la función de notificación inyectados, con los mismos textos (asignada / reasignada con fecha y capilla / rechazada).
  - El Laico sigue viendo solo sus intenciones.
  - El tipo inválido es una regla del dominio y conserva `{ mensaje: "Error al registrar intención de misa", error: … }`.
- **Tecnología / clase del sílabo / respaldo:** igual que REF-E6-03.
- **Motivo:** refactorización del módulo.
- **Dependencias impactadas:** `services/notificaciones.service.js` (`crearNotificacionService`) se inyecta hasta la Etapa 9.

### REF-E6-06 — Contenedor, `app.js` y pruebas de la etapa

- **Archivos afectados:** `src/main/container.js`, `src/app.js`, `test/eventos.test.js` (nuevo).
- **Antes:** las tres rutas se montaban con routers importados directamente.
- **Ahora:**
  - **Contenedor:** construye los tres repositorios, la unidad de trabajo y los 16 casos de uso, y `app.js` monta las tres fábricas de rutas.
  - **Pruebas:** 6 pruebas nuevas con una unidad de trabajo falsa que simula commit y rollback:
    1. La eucaristía se crea en la misma transacción.
    2. El rollback deshace el evento.
    3. Alcance 403 y duplicado 409.
    4. Orden de los bloqueos (evento y luego eucaristía).
    5. Horario duplicado.
    6. Validaciones de entrada.
- **Tecnología / clase del sílabo:** DI y dobles de prueba (28/09); transacciones (26/10).
- **Respaldo:** `diapositivas-clase-7-di-contenedores`; taller, `test/salary-audit.test.js`.
- **Motivo:** D-11.
- **Dependencias impactadas:** se verificó que los 207 archivos cargan sin `require` indefinidos.

---

## Etapa 7 — Catequesis: inscripciones, inscritos e historial; segunda transacción y concurrencia pesimista (13-nov-2026)

**Verificación de la etapa:**
- **Comparación contra el original:** 1 433 peticiones, 44 casos nuevos de catequesis:
  - Inscripciones: obligatorios, comprobante, `id_laico` del personal, nivel inválido, aprobada vigente, registro, aprobar (el trigger crea el inscrito), rechazar, eliminar y listados por rol.
  - Inscritos: obligatorios, cédula, nivel, certificados previos, certificado del nivel, catequista de otra capilla rechazado por trigger, creación, cambio de estado con y sin historial, Finalizado con certificado, filtros por rol y por nombre, eliminación.
  - Historial: registro manual y consultas.
- **Diferencias:** solo errores inesperados (ids no numéricos) y las ya conocidas de etapas anteriores. El contenido de `historial_inscrito` quedó idéntico en las dos bases.
- **Prueba de concurrencia (manual):** una sesión externa bloquea un inscrito Activo, lo pasa a Pendiente y registra su historial; mientras tanto, la API recibe el cambio a Finalizado.
  - Original: registra `Activo > Finalizado`, un estado anterior que ya no era real.
  - Refactorizado: espera, lee el estado confirmado y registra `Pendiente > Finalizado`.
- `npm test`: 25 pruebas en verde, incluidas 6 nuevas.

**Revisión del frontend:** las páginas de catequesis envían los mismos campos que lee el backend (`nivel, id_capilla, monto, id_documento, id_laico`; los campos del inscrito; `id_catequista, estado, nota`). No hay incompatibilidades.

### REF-E7-01 — Rechazos de reglas de negocio de la base traducidos a `ErrorNegocio`

- **Archivos afectados:** `src/infrastructure/database/errores-postgres.js` (nuevo).
- **Antes:**
  - Dos funciones PL/pgSQL rechazan operaciones con `RAISE EXCEPTION`: `fn_validar_catequista` (inscritos) y `fn_validar_solicitud_duplicada` (solicitudes de sacramento).
  - El controlador devolvía su mensaje al usuario.
- **Ahora:**
  - `consultarConReglas(db, sql, valores)` convierte el SQLSTATE `P0001` (`RAISE EXCEPTION`) en `ErrorNegocio` con el mismo mensaje.
  - Cualquier otro error de la base sigue siendo inesperado (500 genérico, D-15).
- **Tecnología / clase del sílabo:** middleware de excepciones (30/09); acceso a datos (05/10).
- **Respaldo:** `Clase 6`, diap. 11 (las excepciones nacen en Dominio, Use Case o Repositorio y llegan al middleware) y diap. 12 (excepciones de dominio).
- **Motivo:** sin esta traducción, D-15 habría reemplazado mensajes de negocio que el usuario necesita (por ejemplo, "El catequista no pertenece a la capilla de este inscrito") por "Error interno del servidor". Con ella se conserva el comportamiento original (Regla 4); no requiere pregunta porque no cambia nada visible.
- **Dependencias impactadas:** el repositorio de inscritos (crear, actualizar) y el de solicitudes (Etapa 8).

### REF-E7-02 — `ejecutarConAuditoria` pasa a infraestructura

- **Archivos afectados:**
  - Nuevo: `src/infrastructure/database/ejecutar-con-auditoria.js`.
  - Modificados: `src/repositories/auditoria.repository.js`, `src/infrastructure/repositories/postgres-usuario-repository.js`.
- **Antes:** la transacción con `set_config('app.current_user_id')` estaba escrita a mano dentro del repositorio de auditoría.
- **Ahora:**
  - Se apoya en `withTransaction` (taller) y recibe el pool.
  - `auditoria.repository.js` conserva la firma anterior para los repositorios antiguos que todavía la usan (movimientos, donaciones), delegando en la nueva función. No hay dos implementaciones.
- **Tecnología / clase del sílabo:** transacciones (26/10); N-Capas (07/09).
- **Respaldo:** taller, `with-transaction.js`; `sem-8`, diap. 4–5.
- **Motivo:** un solo mecanismo transaccional para auditoría y unidades de trabajo.
- **Dependencias impactadas:** Usuarios, Auth e Inscripciones (verificado: la auditoría de `usuarios` e `inscripciones_catequesis` registra al mismo usuario que antes).

### REF-E7-03 — Módulo Inscripciones de catequesis

- **Archivos afectados:**
  - Dominio: `src/domain/entities/inscripcion-catequesis.js`, `src/domain/rules/niveles-catequesis.js`, `src/domain/specifications/inscripcion-catequesis-specification.js`, `src/domain/ports/inscripcion-catequesis-repository.js`, `src/domain/ports/certificado-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-inscripcion-catequesis-repository.js`, `postgres-certificado-repository.js`, `src/infrastructure/mappers/inscripcion-catequesis-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/inscripcion-catequesis-response.dto.js`, `src/application/mappers/inscripcion-catequesis.mapper.js`, `src/application/use-cases/queries/listar-inscripciones-catequesis.js`, `obtener-inscripcion-catequesis-por-id.js`, `src/application/use-cases/commands/registrar-inscripcion-catequesis.js`, `revisar-inscripcion-catequesis.js`, `eliminar-inscripcion-catequesis.js`.
  - Presentación: `src/presentation/dtos/catequesis-inputs.js`, `src/presentation/controllers/inscripcion-catequesis.controller.js`, `src/presentation/routes/inscripcion-catequesis.routes.js`.
  - Eliminados: los cuatro archivos antiguos de `inscripcionesCatequesis`.
- **Antes:** el controlador decidía qué inscripciones ve cada rol y quién es el `id_laico`; el servicio consultaba directamente los repositorios de usuarios y certificados.
- **Ahora:**
  - El alcance por rol vive en `ListarInscripcionesCatequesis`.
  - Las reglas (nivel válido, aprobada vigente, certificado ya emitido) están en `RegistrarInscripcionCatequesis`, que recibe los repositorios de usuarios y certificados.
  - Aprobar y rechazar son un mismo caso de uso parametrizado por la decisión (`RevisarInscripcionCatequesis`), con auditoría del revisor y notificación al laico.
  - Los niveles válidos y los certificados requeridos son constantes del dominio.
- **Tecnología / clase del sílabo:** hexagonal (07/09); SOLID (14/09); DTO/CQRS (21/09); DI (28/09); excepciones (30/09); Repository/Specification (05/10); validación de DTO (19/10).
- **Respaldo:** mismas diapositivas y archivos del taller que REF-E6-03.
- **Motivo:** refactorización del módulo.
- **Dependencias impactadas:** `PostgresCertificadoRepository` arranca con una sola consulta (`buscarEmitido`) y se completa en la Etapa 8.

### REF-E7-04 — Módulo Inscritos con unidad de trabajo inscrito + historial (D-08) y concurrencia pesimista (D-17)

- **Archivos afectados:**
  - Dominio: `src/domain/entities/inscrito-catequesis.js` (`estaFinalizado`, `cambiaDeEstado`), `src/domain/specifications/inscrito-catequesis-specification.js`, `src/domain/ports/inscrito-catequesis-repository.js`, `src/domain/ports/inscritos-transaction.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-inscrito-catequesis-repository.js`, `src/infrastructure/mappers/inscrito-catequesis-persistence.mapper.js`, `src/infrastructure/transactions/pg-inscritos-transaction.js`.
  - Aplicación: `src/application/dtos/inscrito-catequesis-response.dto.js`, `src/application/mappers/inscrito-catequesis.mapper.js`, `src/application/use-cases/queries/listar-inscritos-catequesis.js`, `obtener-inscrito-catequesis-por-id.js`, `obtener-inscrito-pendiente-por-cedula.js`, `src/application/use-cases/commands/registrar-inscrito-catequesis.js`, `actualizar-inscrito-catequesis.js`, `eliminar-inscrito-catequesis.js`, `reglas-inscrito.js`.
  - Presentación: `src/presentation/controllers/inscrito-catequesis.controller.js`, `src/presentation/routes/inscrito-catequesis.routes.js`.
  - Transitorio: `src/services/inscritosCatequesis.service.js`.
  - Eliminados: ruta, controlador y repositorio antiguos de `inscritosCatequesis`.
- **Antes:** el servicio actualizaba el inscrito y después, en otra llamada, creaba la fila del historial con el estado leído antes (sin bloqueo).
- **Ahora:**
  - **Unidad de trabajo:** `PgInscritosTransaction.run()` entrega los repositorios de inscrito e historial sobre el mismo cliente.
  - **Concurrencia pesimista:** `ActualizarInscritoCatequesis` lee el inscrito con `SELECT … FROM inscritos_catequesis … FOR UPDATE`, valida el cierre (Finalizado con certificado), actualiza y, si cambió el estado, escribe el historial, todo en una sola transacción. Trazas: `inscrito_bloqueado`, `inscrito_escrito_pendiente`, `historial_escrito_pendiente`, `tx_*`.
  - **Reglas de certificados:** quedan en `reglas-inscrito.js` con los mismos mensajes.
  - **Errores:** los de negocio responden `{ mensaje: detalle, error: detalle }`, como antes.
  - **Puente transitorio:** `services/inscritosCatequesis.service.js` ya no tiene lógica propia; delega en los mismos casos de uso (con la transacción) para Certificados hasta la Etapa 8.
- **Tecnología / clase del sílabo:** ACID y concurrencia pesimista (26/10); trazabilidad (28/10); además de lo de REF-E7-03.
- **Respaldo:** `sem-8`, diap. 4–5, 12–13 y 27–30; taller, `TypeOrmSalaryTransaction` y `with-transaction.js`.
- **Motivo:** D-08 y D-17.
- **Dependencias impactadas:** `controllers/certificados.controller.js` (a través del puente) y `src/repositories/personas.repository.js`, que queda solo con `obtenerPersonaPorIdRepository`.
- **Cambio de comportamiento (autorizado en D-08 y D-15):** si falla la escritura del historial, el cambio de estado se deshace (antes quedaba sin historial) y la respuesta es 500 genérico.

### REF-E7-05 — Módulo Historial del inscrito

- **Archivos afectados:**
  - Dominio: `src/domain/entities/historial-inscrito.js`, `src/domain/ports/historial-inscrito-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-historial-inscrito-repository.js`, `src/infrastructure/mappers/historial-inscrito-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/historial-inscrito-response.dto.js`, `src/application/mappers/historial-inscrito.mapper.js`, `src/application/use-cases/queries/listar-historial-inscrito.js`, `obtener-historial-inscrito-por-id.js`, `src/application/use-cases/commands/registrar-historial-inscrito.js`.
  - Presentación: `src/presentation/controllers/historial-inscrito.controller.js`, `src/presentation/routes/historial-inscrito.routes.js`.
  - Eliminados: los cuatro archivos antiguos de `historialInscrito`.
- **Antes / ahora:** mismo patrón por capas; las rutas y los roles no cambian.
- **Tecnología / clase del sílabo / respaldo:** igual que REF-E7-03.
- **Motivo:** refactorización del módulo; su repositorio también participa en la unidad de trabajo de REF-E7-04.
- **Dependencias impactadas:** ninguna.

### REF-E7-06 — Contenedor, `app.js` y pruebas

- **Archivos afectados:** `src/main/container.js`, `src/app.js`, `test/catequesis.test.js` (nuevo).
- **Antes:** las tres rutas se montaban con routers importados directamente.
- **Ahora:**
  - **Contenedor:** crea los repositorios, la unidad de trabajo de inscritos y los 15 casos de uso de catequesis.
  - **Pruebas:** 6 nuevas:
    1. Bloqueo e historial con el estado anterior.
    2. Rollback cuando falla el historial.
    3. Bloqueo de un inscrito Finalizado con certificado.
    4. Reglas al registrar un inscrito.
    5. `id_laico` según el rol y aprobada vigente.
    6. Traducción de `RAISE EXCEPTION`.
- **Tecnología / clase del sílabo:** DI y dobles de prueba (28/09); transacciones (26/10).
- **Respaldo:** `diapositivas-clase-7-di-contenedores`; taller, `test/`.
- **Motivo:** D-11.
- **Dependencias impactadas:** se verificó que los 244 archivos cargan sin `require` indefinidos.

## Etapa 8 — Sacramentos: solicitudes, beneficiarios, certificados y documentos (13-nov-2026)

**Verificación de la etapa:**
- **Comparación contra el original:** 1 502 peticiones, 69 casos nuevos.
  - Solicitudes: obligatorios, sacramento inválido, cédula de beneficiario inválida, prerrequisito propio, propia y para terceros, duplicada (trigger `P0001` → 400), `verificar-duplicada`, listados por rol, asignar (validaciones, fecha pasada, renombrado del documento adjunto, bautizo ya agendado ese día), aprobar, rechazar y eliminar.
  - Beneficiarios: obligatorios, cédula inválida, solicitud atendida, persona que ya tiene el certificado, alta y baja.
  - Certificados: listados, `verificar-prerequisito`, alta por Laico, Catequista y Sacerdote, emitir (manual y con PDF generado), rechazar (emitido y pendiente) y eliminar.
  - Documentos: listados, documento ajeno (403), validaciones de alta y baja por un rol sin permiso.
- **Diferencias:** solo errores inesperados que ahora devuelven 500 genérico (D-15). Por ejemplo, eliminar una solicitud que tiene beneficiarios (clave foránea) antes devolvía 500 con el texto de PostgreSQL. Las tablas `solicitudes_sacramento`, `beneficiarios_solicitud`, `certificados`, `inscritos_catequesis`, `documentos` y `notificaciones` quedaron idénticas en las dos bases. El PDF generado al emitir mide lo mismo (29 012 bytes) con la nueva ruta de fuentes.
- **Efectos encadenados comprobados:** emitir el Bautismo de una persona activa su inscrito Pendiente de Primera Comunión; rechazar un certificado pendiente rechaza la solicitud que dependía de él y elimina el inscrito pendiente, con las mismas notificaciones.
- `npm test`: 32 pruebas en verde, incluidas 7 nuevas.

**Revisión del frontend:** los servicios `solicitudes-sacramento`, `beneficiarios-solicitud`, `certificados` y `documentos` envían los mismos campos que leen los DTOs de entrada y reciben las mismas claves de respuesta (`solicitud(es)`, `beneficiario(s)`, `certificado(s)`, `documento(s)`, `duplicada`, `cumple`, `total`). El campo `telefono` de un beneficiario no lo leía el original y tampoco ahora. No hay incompatibilidades.

### REF-E8-01 — Módulo Solicitudes de sacramento

- **Archivos afectados:**
  - Dominio: `src/domain/entities/solicitud-sacramento.js`, `src/domain/rules/sacramentos.js`, `src/domain/specifications/solicitud-sacramento-specification.js`, `src/domain/ports/solicitud-sacramento-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-solicitud-sacramento-repository.js`, `src/infrastructure/mappers/solicitud-sacramento-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/solicitud-sacramento-response.dto.js`, `src/application/mappers/solicitud-sacramento.mapper.js`; consultas `listar-solicitudes-sacramento`, `obtener-solicitud-sacramento-por-id`, `verificar-solicitud-duplicada`; comandos `registrar-`, `asignar-`, `aprobar-`, `rechazar-` y `eliminar-solicitud-sacramento`.
  - Presentación: `src/presentation/dtos/sacramentos-inputs.js`, `src/presentation/controllers/solicitud-sacramento.controller.js`, `src/presentation/routes/solicitud-sacramento.routes.js`.
  - Eliminados: ruta, controlador, servicio y repositorio antiguos de `solicitudesSacramento`.
- **Antes:**
  - El servicio mezclaba el alcance por rol, el prerrequisito, el renombrado del documento y la notificación al solicitante.
  - Los sacramentos válidos, los prerrequisitos y qué rol gestiona cada sacramento estaban repetidos como literales.
- **Ahora:**
  - Las tablas de sacramentos (válidos, prerrequisito, certificado que otorga, sacramento dependiente y rol que lo gestiona) son constantes del dominio en `rules/sacramentos.js`, compartidas con Certificados.
  - `ListarSolicitudesSacramento` aplica el alcance por rol mediante `SolicitudSacramentoSpecification`.
  - `RegistrarSolicitudSacramento` valida el prerrequisito solo en modalidad Propia y delega en `fn_crear_solicitud_con_beneficiarios` (una sola sentencia, atómica en la base). El rechazo del trigger `fn_validar_solicitud_duplicada` llega como `ErrorNegocio` (REF-E7-01).
  - `AsignarSolicitudSacramento` conserva la regla de un bautizo por día, el renombrado del documento adjunto y la notificación.
  - Las funciones `fn_*` y los triggers de la base no se tocan.
- **Tecnología / clase del sílabo:** hexagonal (07/09); SOLID (14/09); DTO/CQRS (21/09); DI (28/09); excepciones (30/09); Repository/Specification (05/10); validación de DTO (19/10).
- **Respaldo:** `diapositivas-clase-4-solid-arquitectura-hexagonal-final`; `diapositivas-clase-5-dtos-mapeo-cqrs-v4`; `Clase 6`, diap. 11–12; taller, `employee` (entidad, puerto, repositorio, casos de uso y controlador).
- **Motivo:** refactorización del módulo.
- **Dependencias impactadas:** Documentos (renombrado) y Certificados (solicitud dependiente).

### REF-E8-02 — Módulo Beneficiarios de solicitud

- **Archivos afectados:**
  - Dominio: `src/domain/entities/beneficiario-solicitud.js`, `src/domain/ports/beneficiario-solicitud-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-beneficiario-solicitud-repository.js`, `src/infrastructure/mappers/beneficiario-solicitud-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/beneficiario-solicitud-response.dto.js`, `src/application/mappers/beneficiario-solicitud.mapper.js`; `listar-beneficiarios-solicitud`, `registrar-beneficiario-solicitud`, `eliminar-beneficiario-solicitud`.
  - Presentación: `src/presentation/controllers/beneficiario-solicitud.controller.js`, `src/presentation/routes/beneficiario-solicitud.routes.js`.
  - Eliminados: los cuatro archivos antiguos de `beneficiariosSolicitud`.
- **Antes / ahora:** mismo patrón por capas. Las reglas (solicitud no atendida, cédula válida, beneficiario que ya tiene el certificado) pasan al caso de uso con los mismos mensajes.
- **Tecnología / clase del sílabo / respaldo:** igual que REF-E8-01.
- **Motivo:** refactorización del módulo.
- **Dependencias impactadas:** ninguna.
- **Cambio de comportamiento (D-15):** un `rol_beneficiario` fuera de los admitidos por la base (`Bautizando`, `Tercero`, `Conyuge`) respondía 400 con el texto de la restricción `CHECK`; ahora responde 500 genérico. El frontend solo envía roles válidos (ver P-02).

### REF-E8-03 — Módulo Certificados y generador de PDF detrás de un puerto

- **Archivos afectados:**
  - Dominio: `src/domain/entities/certificado.js` (`estaEmitido`), `src/domain/specifications/certificado-specification.js`, `src/domain/ports/certificado-repository.js` (completado), `src/domain/ports/generador-certificado-pdf.js` (nuevo), `src/domain/ports/usuario-repository.js` (`buscarPorPersona`).
  - Infraestructura: `src/infrastructure/repositories/postgres-certificado-repository.js`, `src/infrastructure/mappers/certificado-persistence.mapper.js`, `src/infrastructure/pdf/certificado-pdf.js` (movido desde `services/certificadoPdf.service.js`), `src/infrastructure/pdf/pdfkit-certificado-generator.js`, `src/infrastructure/repositories/postgres-usuario-repository.js`.
  - Aplicación: `src/application/dtos/certificado-response.dto.js`, `src/application/mappers/certificado.mapper.js`; consultas `listar-certificados`, `obtener-certificado-por-id`, `verificar-prerequisito-certificado`, `obtener-id-persona-de-usuario`; comandos `registrar-`, `emitir-`, `rechazar-` y `eliminar-certificado`.
  - Presentación: `src/presentation/dtos/certificado-documento-inputs.js`, `src/presentation/controllers/certificado.controller.js`, `src/presentation/routes/certificado.routes.js`.
  - Eliminados: ruta, controlador, servicio y repositorio antiguos de `certificados`; `services/certificadoPdf.service.js`; los puentes transitorios `services/inscritosCatequesis.service.js`, `services/personas.service.js` y `repositories/personas.repository.js`.
- **Antes:**
  - El controlador llamaba al servicio de PDF (pdfkit) directamente.
  - Emitir y rechazar resolvían los efectos encadenados (activar o eliminar el inscrito, rechazar la solicitud dependiente) a través del puente transitorio de inscritos.
- **Ahora:**
  - `EmitirCertificado` depende del puerto `GeneradorCertificadoPdf`; `PdfkitCertificadoGenerator` es el adaptador. La ruta de fuentes se ajustó a la nueva ubicación (`src/assets/fonts`).
  - `EmitirCertificado` activa el inscrito pendiente usando la misma instancia de `ActualizarInscritoCatequesis` (con su unidad de trabajo y su bloqueo, REF-E7-04). `RechazarCertificado` usa `EliminarInscritoCatequesis`. Ya no hay puentes transitorios.
  - Las reglas por rol (qué tipos puede registrar o emitir cada rol, prerrequisito, estado Emitido inmutable) están en los casos de uso con los mismos mensajes.
- **Tecnología / clase del sílabo:** puertos y adaptadores (07/09); DIP (14/09); DI (28/09); además de lo de REF-E8-01.
- **Respaldo:** `diapositivas-clase-4-solid-arquitectura-hexagonal-final` (puertos de salida hacia servicios técnicos); taller, puerto `PasswordHasher` / adaptador como modelo de un servicio técnico detrás de un puerto.
- **Motivo:** el caso de uso no debe depender de pdfkit (DIP); quitar los puentes transitorios de la Etapa 7.
- **Dependencias impactadas:** Inscritos de catequesis (activación y eliminación encadenadas) y Notificaciones (sigue usando el servicio antiguo hasta la Etapa 9).

### REF-E8-04 — Módulo Documentos

- **Archivos afectados:**
  - Dominio: `src/domain/entities/documento.js` (`perteneceA`), `src/domain/specifications/documento-specification.js`, `src/domain/ports/documento-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-documento-repository.js`, `src/infrastructure/mappers/documento-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/documento-response.dto.js`, `src/application/mappers/documento.mapper.js`; `listar-documentos`, `obtener-documento-por-id`, `registrar-documento`, `eliminar-documento`.
  - Presentación: `src/presentation/controllers/documento.controller.js`, `src/presentation/routes/documento.routes.js`.
  - Eliminados: los cuatro archivos antiguos de `documentos`.
- **Antes:** el controlador comprobaba si el documento era del usuario o si su rol podía validar comprobantes.
- **Ahora:** `ObtenerDocumentoPorId` lanza `ErrorPermiso` (403) con el mismo mensaje; la entidad decide la pertenencia.
- **Tecnología / clase del sílabo / respaldo:** igual que REF-E8-01; `ErrorPermiso` como en REF-E6-01.
- **Motivo:** refactorización del módulo.
- **Dependencias impactadas:** Solicitudes (renombrado al asignar).

### REF-E8-05 — Contenedor, `app.js`, legado reducido y pruebas

- **Archivos afectados:** `src/main/container.js`, `src/app.js`, `src/services/usuarios.service.js`, `src/repositories/usuarios.repository.js`, `test/sacramentos.test.js` (nuevo).
- **Antes:** las cuatro rutas se montaban con routers importados directamente.
- **Ahora:**
  - **Contenedor:** crea los cuatro repositorios, el generador de PDF y los 23 casos de uso. `ActualizarInscritoCatequesis` y `EliminarInscritoCatequesis` se comparten con Certificados.
  - **Legado:** `usuarios.service.js` queda solo con `obtenerUsuariosService` (Movimientos) y `usuarios.repository.js` con las tres consultas que usan Notificaciones y Movimientos; se eliminan en la Etapa 9.
  - **Pruebas:** 7 nuevas:
    1. Prerrequisito propio sin escribir nada.
    2. Sacramento ya recibido.
    3. Solicitud para terceros con beneficiarios.
    4. DTO de entrada (sacramento y cédula).
    5. Certificado emitido no se rechaza.
    6. Efectos encadenados de rechazar un Bautismo.
    7. Permiso para ver documentos.
- **Tecnología / clase del sílabo:** DI y dobles de prueba (28/09).
- **Respaldo:** `diapositivas-clase-7-di-contenedores`; taller, `test/`.
- **Motivo:** D-11.
- **Dependencias impactadas:** se verificó que todos los archivos cargan sin `require` indefinidos.

## Etapa 9 — Finanzas, comunicación, auditoría y estadísticas; retiro del código por capas antiguo (13-nov-2026)

**Verificación de la etapa:**
- **Comparación contra el original:** 1 598 peticiones, 96 casos nuevos.
  - Fondos: obligatorios, alcance de lectura por rol, edición por el Tesorero general (conserva la capilla), por el Tesorero de capilla (403) y por el Sacerdote.
  - Movimientos: obligatorios, monto 0, tipo inválido, fondo de otra capilla y fondo inexistente (403), registro por Tesorero y por Sacerdote (con aviso al Tesorero del alcance), filtros, edición con cambio de fondo y eliminación.
  - Cierres: obligatorios, mes en curso y futuro (409), duplicado (409), cierre parroquial y de capilla, listados por alcance.
  - Donaciones: obligatorios, comprobante, monto mínimo, registro, listados por rol, aprobar y rechazar según el alcance del Tesorero (403), aviso al donante y eliminación.
  - Comunicados: obligatorios, Coordinador de otra capilla (403 con contexto), enviado al crear, paso de Borrador a Enviado (avisa una sola vez), listado público y de administración.
  - Notificaciones: marcar leída ajena (404) y propia, marcar todas, envío a miembros (obligatorios, miembro de otra capilla, envío masivo).
  - Actas: obligatorios, fecha pasada, próxima reunión anterior o a más de 40 días, Coordinador con acta parroquial (403), alta, lectura de otra capilla (403), edición con fecha pasada y eliminación.
  - Auditoría y estadísticas públicas.
- **Diferencias:**
  - Las autorizadas por D-14: `GET /api/auditoria` y `/api/auditoria/:id` ya no incluyen `contrasena_hash` dentro de `detalle`.
  - Errores inesperados con 500 genérico (D-15). Por ejemplo, un acta con `asistentes` no numérico antes respondía 403 con el texto de PostgreSQL.
  - El orden de los `id_notificacion` en dos listados de notificaciones. Las notificaciones de un envío masivo se crean en paralelo (`Promise.all`, igual que el original), por lo que el id que recibe cada destinatario varía de una ejecución a otra en los dos sistemas. El contenido es el mismo.
- **Estado final de la base:** `fondos` (con los saldos que actualiza el trigger), `movimientos_financieros`, `cierres_mes`, `donaciones`, `comunicados`, `actas`, `notificaciones` y `auditoria` (incluido el usuario que registra cada cambio) quedaron idénticas en las dos bases.
- `npm test`: 39 pruebas en verde, incluidas 7 nuevas.

**Revisión del frontend:** los servicios `fondos`, `movimientos-financieros`, `cierres-mes`, `donaciones`, `comunicados`, `notificaciones`, `actas` y `estadisticas` envían los mismos campos y parámetros que leen los DTOs de entrada y los controladores, y reciben las mismas claves. No hay incompatibilidades.

### REF-E9-01 — Módulo Notificaciones como puerto, y avisos entre módulos como casos de uso

- **Archivos afectados:**
  - Dominio: `src/domain/entities/notificacion.js`, `src/domain/ports/notificacion-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-notificacion-repository.js`, `src/infrastructure/mappers/notificacion-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/notificacion-response.dto.js`, `src/application/mappers/notificacion.mapper.js`; `queries/listar-notificaciones`; `commands/crear-notificacion`, `notificar-sacerdote`, `notificar-coordinador-nuevo-miembro`, `marcar-notificacion-leida`, `marcar-todas-notificaciones-leidas`, `enviar-notificacion-miembros`.
  - Presentación: `src/presentation/controllers/notificacion.controller.js`, `src/presentation/routes/notificacion.routes.js`.
  - Eliminados: ruta, controlador, servicio y repositorio antiguos de `notificaciones`, y los puentes `services/usuarios.service.js` y `repositories/usuarios.repository.js`.
- **Antes:** `services/notificaciones.service.js` era usado por once casos de uso y controladores. Consultaba usuarios mediante el repositorio antiguo de usuarios.
- **Ahora:**
  - Los avisos son casos de uso que dependen de dos puertos: `NotificacionRepository` y `UsuarioRepository`, este último con `UsuarioSpecification` (rol, capilla, activo).
  - El contenedor los entrega a los demás casos de uso como funciones con la misma firma que antes (`crearNotificacion(idUsuario, titulo, mensaje)`, `notificarSacerdote(titulo, mensaje)`…). Por eso ningún caso de uso de las etapas 4 a 8 cambió.
  - "No encontrada" es `ErrorNoEncontrado` (404). Las reglas del envío a miembros son `ErrorNegocio` (400). Ambos responden `{ mensaje: detalle, error: detalle }`, como antes.
- **Tecnología / clase del sílabo:** puertos y adaptadores (07/09); DIP (14/09); CQRS (21/09); DI (28/09); excepciones (30/09); Specification (05/10).
- **Respaldo:** `diapositivas-clase-4-solid-arquitectura-hexagonal-final`; `diapositivas-clase-7-di-contenedores` (el contenedor compone las dependencias); `Clase 6`, diap. 11–12.
- **Motivo:** retirar el último servicio compartido del código por capas y su acceso directo a la base.
- **Dependencias impactadas:** Usuarios, Auth, Eventos, Intenciones, Inscripciones, Solicitudes y Certificados (solo cambia el origen de la función inyectada).

### REF-E9-02 — Módulos Fondos, Movimientos financieros, Cierres de mes y Donaciones

- **Archivos afectados:**
  - Dominio:
    - Entidades: `fondo`, `movimiento-financiero`, `cierre-mes`, `donacion`.
    - Especificaciones: las de las cuatro entidades.
    - Puertos: los de las cuatro entidades.
    - Reglas: `src/domain/rules/alcance-financiero.js`, `movimientos.js`, `alcance-donaciones.js`, `fondos-parroquiales.js`.
  - Infraestructura: los cuatro repositorios `postgres-*` y sus mappers de persistencia.
  - Aplicación:
    - DTOs y mappers de salida de las cuatro entidades.
    - Consultas: `listar-fondos`, `obtener-fondo-por-id`, `listar-movimientos-financieros`, `obtener-movimiento-financiero-por-id`, `listar-cierres-mes`, `obtener-cierre-mes-por-id`, `listar-donaciones`, `obtener-donacion-por-id`.
    - Comandos: `crear-`, `actualizar-` y `eliminar-fondo`; `registrar-`, `actualizar-` y `eliminar-movimiento-financiero`; `notificar-tesorero-por-movimiento`; `generar-cierre-mes`, `eliminar-cierre-mes`; `registrar-donacion`, `revisar-donacion`, `eliminar-donacion`.
  - Presentación: `src/presentation/dtos/finanzas-inputs.js`, cuatro controladores y cuatro fábricas de rutas.
  - Eliminados: los dieciséis archivos antiguos de estos módulos.
- **Antes:**
  - Los permisos por alcance (`puedeEditarFondo`, `puedeGestionarDonacion`…) estaban en servicios y los controladores los importaban.
  - El controlador de movimientos consultaba directamente los repositorios de fondos y de usuarios.
  - Los filtros SQL se armaban con objetos sueltos.
- **Ahora:**
  - **Reglas de alcance:** son funciones puras del dominio, con los mismos criterios.
  - **Filtros:** usan especificaciones. `aplicarAlcance` distingue "sin filtro" de "alcance de una capilla nula" (solo lo parroquial), un caso que antes dependía de comparar contra `undefined`.
  - **Auditoría:** movimientos y cambios de estado de donaciones se escriben con `ejecutarConAuditoria(pool, …)` (REF-E7-02). Así el trigger registra al usuario y, al aprobar una donación, el ingreso queda a nombre del revisor, igual que antes.
  - **Aprobar y rechazar:** son un mismo caso de uso parametrizado por la decisión (`RevisarDonacion`), como en Inscripciones.
  - **Cierre mensual:** recibe el reloj por constructor para poder probar la regla del mes en curso. Sus dos reglas lanzan `ErrorDuplicado` (409), porque el original respondía 409 a todo fallo del cierre (ver P-03).
  - **Respuestas:** se conservan los textos y códigos (`{ mensaje: 'Error al registrar movimiento financiero', error: 'Tipo inválido…' }`, 403 de alcance solo con `mensaje`, etc.).
- **Tecnología / clase del sílabo:** las de REF-E9-01; validación de DTO (19/10).
- **Respaldo:** las de REF-E9-01; `diapositivas-clase-5-dtos-mapeo-cqrs-v4` (DTO de entrada y salida).
- **Motivo:** refactorización de los módulos.
- **Dependencias impactadas:** `auditoria.repository.js` deja de existir; `ejecutarConAuditoria` ya solo se usa desde infraestructura.
- **Cambio de comportamiento (D-15):** un error de la base al registrar o actualizar un movimiento, o al registrar una donación, respondía 400 con el texto de PostgreSQL. Al generar un cierre respondía 409. Ahora los tres responden 500 genérico. Los errores de negocio conservan su código.

### REF-E9-03 — Módulos Comunicados y Actas

- **Archivos afectados:**
  - Dominio: entidades `comunicado` y `acta`, sus especificaciones y sus puertos.
  - Infraestructura: los dos repositorios `postgres-*` y sus mappers.
  - Aplicación: DTOs y mappers de salida; `listar-comunicados-publicos`, `listar-comunicados`, `obtener-comunicado-por-id`, `crear-`, `actualizar-` y `eliminar-comunicado`, `reglas-comunicado`; `listar-actas`, `obtener-acta-por-id`, `registrar-`, `actualizar-` y `eliminar-acta`, `reglas-acta`.
  - Presentación: `src/presentation/dtos/comunicacion-inputs.js`, dos controladores; `comunicado.routes.js` exporta las dos fábricas (pública y de administración).
  - Eliminados: los ocho archivos antiguos.
- **Antes:**
  - Las validaciones de fechas del acta estaban en el controlador.
  - El aviso de un comunicado enviado se resolvía en el controlador con el repositorio de usuarios.
- **Ahora:**
  - Las fechas del acta son reglas del DTO de entrada, con los mismos mensajes. Al editar no se exige fecha futura, como antes.
  - El alcance del Coordinador es `ErrorPermiso` (403) con el contexto de la operación (`{ mensaje: 'Error al crear comunicado', error: … }`).
  - El aviso al enviar un comunicado vive en `reglas-comunicado.js`: Laicos y Coordinadores de la capilla, y el Sacerdote si lo envió un Coordinador. Solo se avisa la primera vez que el comunicado pasa a Enviado.
- **Tecnología / clase del sílabo / respaldo:** las de REF-E9-02.
- **Motivo:** refactorización de los módulos.
- **Dependencias impactadas:** Notificaciones.
- **Cambio de comportamiento (D-15):** un error de la base al crear o editar respondía 403 con el texto de PostgreSQL; ahora responde 500 genérico.

### REF-E9-04 — Auditoría (oculta `contrasena_hash`, D-14) y Estadísticas públicas

- **Archivos afectados:**
  - Dominio: `src/domain/entities/registro-auditoria.js`, `src/domain/specifications/auditoria-specification.js`, `src/domain/ports/auditoria-repository.js`, `src/domain/ports/estadisticas-repository.js`.
  - Infraestructura: `src/infrastructure/repositories/postgres-auditoria-repository.js`, `postgres-estadisticas-repository.js`, `src/infrastructure/mappers/registro-auditoria-persistence.mapper.js`.
  - Aplicación: `src/application/dtos/registro-auditoria-response.dto.js`, `src/application/mappers/registro-auditoria.mapper.js`, `listar-auditoria`, `obtener-registro-auditoria-por-id`, `obtener-estadisticas-publicas`.
  - Presentación: dos controladores y dos fábricas de rutas.
  - Eliminados: los ocho archivos antiguos.
- **Antes:** la respuesta devolvía la fila de `vista_auditoria` tal cual, incluido el hash de la contraseña que el trigger copia de `usuarios`.
- **Ahora:** el DTO de salida es una lista blanca y, dentro de `detalle`, quita `contrasena_hash`. El registro en la base no cambia. Estadísticas mantiene su consulta y su forma de respuesta.
- **Tecnología / clase del sílabo:** DTO de salida (21/09); Specification (05/10).
- **Respaldo:** `diapositivas-clase-5-dtos-mapeo-cqrs-v4` (el DTO de salida decide qué datos se exponen).
- **Motivo:** D-14.
- **Dependencias impactadas:** ninguna (el frontend no lee `contrasena_hash`).
- **Cambio de comportamiento (autorizado en D-14):** ver "Antes / ahora". Queda pendiente `codigo_recuperacion_hash` (ver P-04).

### REF-E9-05 — Correo como adaptador de infraestructura; contenedor, `app.js` y pruebas

- **Archivos afectados:**
  - `src/infrastructure/mail/enviar-correo-recuperacion.js` (movido desde `services/mailer.service.js`, solo cambia la ruta de `require`).
  - `src/main/container.js`, `src/app.js`, `test/finanzas-comunicacion.test.js` (nuevo).
  - Eliminadas las carpetas `src/controllers`, `src/routes`, `src/services` y `src/repositories`.
- **Antes:** `app.js` mezclaba fábricas de rutas con routers importados del código por capas.
- **Ahora:**
  - Todas las rutas se crean con fábricas que reciben su controlador desde el contenedor.
  - El backend queda organizado solo en `domain`, `application`, `infrastructure`, `presentation` y `main`, más `config`, `database`, `utils` y `assets`.
  - **Pruebas:** 7 nuevas:
    1. Cierre en curso y duplicado.
    2. Alcance de donaciones y aviso al donante.
    3. Movimiento en fondo ajeno y tipo inválido, sin escribir.
    4. Aviso al Tesorero del alcance.
    5. Envío a miembros.
    6. DTO de auditoría (D-14).
    7. Monto 0 en el DTO de movimiento.
- **Tecnología / clase del sílabo:** hexagonal (07/09); DI (28/09).
- **Respaldo:** taller, estructura de carpetas y `main/container.js`.
- **Motivo:** cierre de la refactorización por capas (D-04).
- **Dependencias impactadas:** se verificó que los 373 archivos de `src` cargan sin `require` indefinidos.

## Etapa 10 — Caché Cache-Aside del catálogo de capillas (D-09) (13-nov-2026)

**Verificación de la etapa:**
- **Comparación contra el original:** 1 607 peticiones, 9 casos nuevos. La secuencia probada fue:
  1. Leer la lista y una capilla.
  2. Editarla.
  3. Volver a leer (devuelve el dato nuevo).
  4. Intentar eliminarla (falla por clave foránea, D-15) y volver a leer.
  5. Crear una capilla y releer la lista.
- **Diferencias:** solo las ya conocidas. Ninguna lectura devolvió una copia vieja.
- **Trazas del servidor refactorizado:** 21 `cache_hit` y 6 `cache_invalidated`. La eliminación fallida no invalidó la caché.
- `npm test`: 45 pruebas en verde, incluidas 6 nuevas:
  1. Fallo y acierto de caché, reconstruyendo la entidad inmutable.
  2. Un "no encontrada" no se cachea.
  3. Invalidación al editar.
  4. Sin invalidación si la escritura falla.
  5. Fallo de la caché después de escribir.
  6. Vencimiento del TTL.

### REF-E10-01 — Puerto de caché y adaptador `MemoryCache` del taller

- **Archivos afectados:** `src/domain/ports/cache.js` (nuevo), `src/infrastructure/cache/memory-cache.js` (copiado del taller).
- **Antes:** no existía caché.
- **Ahora:**
  - `MemoryCache` es el del taller: `Map` con `expiresAt` y copia serializada.
  - Solo se agregó que extienda el puerto `Cache`, con los mismos tres métodos (`get`, `set`, `remove`).
  - Se usa una sola instancia, creada en el contenedor.
- **Tecnología / clase del sílabo:** pooling y caché (Clase 10); puertos y adaptadores (07/09).
- **Respaldo:**
  - `clase-10-pooling-cache-conceptos-diseno`: diap. 13 (hit / miss), diap. 14 (Cache-Aside: "la aplicación busca en caché; si falta el dato, consulta la base de datos y guarda una copia") y diap. 16 (TTL e invalidación son mecanismos distintos).
  - Taller: `src/infrastructure/cache/memory-cache.js`.
- **Motivo:** D-09. Redis queda fuera, como autorizó el equipo.
- **Dependencias impactadas:** ninguna.

### REF-E10-02 — Lectura Cache-Aside e invalidación en el módulo Capillas

- **Archivos afectados:**
  - Nuevo: `src/application/cache/cache-capillas.js`.
  - Modificados: `src/application/use-cases/queries/listar-capillas.js`, `obtener-capilla-por-id.js`, `src/application/use-cases/commands/crear-capilla.js`, `actualizar-capilla.js`, `eliminar-capilla.js`, `src/main/container.js`.
  - Pruebas: `test/cache-capillas.test.js` (nuevo).
- **Antes:** cada `GET /api/capillas` y `GET /api/capillas/:id` consultaba la base. Estas rutas son públicas y las usan los formularios de registro y casi todas las pantallas.
- **Ahora:**
  - **Lectura:** los dos casos de uso buscan primero la clave (`sys:capillas`, `sys:capilla:{id}`). Si falta, consultan el repositorio y guardan la copia con TTL de 60 s, como `FindEmployeeById` del taller. Al leer de la caché se reconstruye la entidad `Capilla` (inmutable), así que el resto del flujo no distingue el origen. Las trazas son `cache_hit` y `cache_miss`.
  - **Invalidación:** crear, editar y eliminar quitan la lista y la capilla afectada **después** de que la escritura terminó bien, como `UpdateSalaryWithAudit` del taller. Si la escritura falla, la copia sigue siendo el dato vigente.
  - **Fallo de la caché:** si la caché falla al invalidar, la escritura ya hecha no se deshace. Se registra `cache_invalidation_failed_after_write` y la copia vence por TTL.
  - **Alcance:** la tabla `capillas` solo se modifica desde este módulo (ningún trigger ni función de otros módulos la cambia), así que estas invalidaciones cubren todas sus escrituras.
- **Tecnología / clase del sílabo:** Cache-Aside, TTL e invalidación (Clase 10); CQRS, porque las consultas leen de la caché y los comandos la invalidan (21/09).
- **Respaldo:**
  - `clase-10-pooling-cache-conceptos-diseno`, diap. 14 y 16.
  - Taller: `find-employee-by-id.js`, `update-employee.js`, `delete-employee.js` y `update-salary-with-audit.js` (invalidación fuera de la transacción y después de confirmar).
  - PDF del taller, paso 6 ("Conservar las reglas e invalidar la caché").
- **Motivo:** D-09.
- **Dependencias impactadas:** `CrearEvento` usa el repositorio de capillas directamente (sin caché), así que no cambia.
- **Notas:**
  - En una instalación con varios procesos de Node cada uno tendría su propia caché. El TTL corto acota esa diferencia. Una caché compartida (Redis) quedó fuera por decisión del equipo.
  - El taller añade la cabecera `X-Cache-Invalidated` solo en su endpoint de laboratorio. Aquí no se agregó para no cambiar las respuestas; la misma información queda en las trazas.

## Etapa 11 — TypeORM: DataSource, EntitySchema, migración y unidad de trabajo de eventos (D-06) (13-nov-2026)

**Verificación de la etapa:**
- **Migración:** `npm run db:run` crea `typeorm_migrations` y aplica la migración. Una segunda ejecución no hace nada (el historial evita repetirla). El índice quedó creado y no hubo cambios de datos.
- **Comparación contra el original:** 1 607 peticiones con la base migrada, mismas diferencias que en la Etapa 10. Las 16 transacciones de eventos e inscritos confirmaron, y los fallos de validación terminaron en `ROLLBACK`.
- **Rollback con TypeORM:** una eucaristía sin `hora_inicio` falla en la segunda escritura.
  - Original: deja el evento huérfano.
  - Refactorizado: `tx_failed` (código `23502`) seguido de `ROLLBACK`, y no queda ningún evento.
- **Concurrencia con TypeORM:** una sesión externa bloquea el evento y lo mueve a la capilla 2. Mientras tanto, el Coordinador de la capilla 1 lo edita.
  - La API esperó unos 2,5 s a que se liberara el bloqueo (`… LIMIT 1 FOR UPDATE`, generado por TypeORM).
  - Luego validó el dato confirmado y respondió 403. No sobrescribió el cambio.
- **Trazas:** cada SQL de TypeORM queda como `sql_query` con el `requestId` de la petición.
- `npm test`: 49 pruebas en verde, incluidas 4 nuevas.

### REF-E11-01 — `DataSource` de TypeORM, `EntitySchema` y logger de trazas

- **Archivos afectados:**
  - Nuevos: `src/infrastructure/database/typeorm-data-source.js`, `src/infrastructure/database/entities/evento-record.js`, `src/infrastructure/observability/typeorm-trace-logger.js` (copiado del taller).
  - Modificados: `index.js`, `src/app.js`, `package.json` (dependencia `typeorm` fijada en `0.3.28`, como el taller; scripts `db:show` y `db:run`).
- **Antes:** solo `pg`.
- **Ahora:**
  - **DataSource:** usa la misma configuración que el taller (`synchronize: false`, `migrationsTableName: 'typeorm_migrations'`, `logging: ['query', 'error']`, el logger de trazas y el mismo `extra` del pool). Lee las variables `DB_*` del proyecto mediante `config/db.config.js`, así que no hay variables nuevas en `.env`.
  - **Arranque:** `index.js` inicializa el DataSource una sola vez antes de levantar la API y lo pasa a `createApp(dataSource)` y al contenedor, como en el taller.
  - **EventoRecord:** es un registro de persistencia de la tabla `eventos` (no la entidad de dominio), con sus columnas en camelCase y el nombre real de cada columna.
- **Tecnología / clase del sílabo:** ORM, mapeo y migraciones (Unidad II); observabilidad (28/10).
- **Respaldo:**
  - `typeorm-conceptos-programacion-web-apihr-v2`: diap. 6 (Entidad y EntitySchema), diap. 8 (DataSource y conexiones) y diap. 17 (`synchronize: false`).
  - Taller: `typeorm-data-source.js`, `entities/employee-record.js`, `typeorm-trace-logger.js` e `index.js`.
- **Motivo:** D-06.
- **Dependencias impactadas:** el resto de módulos sigue con `pg` y las funciones `fn_*`, como se acordó.
- **Nota:** con el logger del taller, `logMigration` no imprime nada, así que `npm run db:show` no lista las migraciones en consola. El estado queda en la tabla `typeorm_migrations` (ver P-05).

### REF-E11-02 — Migración idempotente

- **Archivos afectados:** `src/infrastructure/database/migrations/1794528000000-AddIndiceEventosFechaHora.js` (nuevo).
- **Antes:** el esquema solo se cargaba desde `SyS - Backup.sql`.
- **Ahora:**
  - La migración crea `idx_eventos_fecha_hora_inicio` sobre `eventos (fecha, hora_inicio)` con `CREATE INDEX IF NOT EXISTS`, y `down` lo elimina con `DROP INDEX IF EXISTS`.
  - Ese índice sirve a la consulta de la regla "Ya hay una eucaristía asignada a esta hora", que se ejecuta dentro de la unidad de trabajo de eventos. En el respaldo, `eventos` solo tiene índice por `id_evento`.
  - Primero se probó un índice sobre `eucaristias (id_evento)`, pero el respaldo ya lo tiene por su restricción `UNIQUE`. Era redundante y se descartó antes de entregar.
- **Tecnología / clase del sílabo:** migraciones (Unidad II).
- **Respaldo:**
  - `typeorm-conceptos-programacion-web-apihr-v2`: diap. 16 (qué registra una migración) y diap. 18 (el historial evita reaplicarla; la reversión requiere `down`).
  - Taller: `1793059200000-AddContractAndSoftDelete.js` (migración idempotente) y PDF del taller, p. 3 (los comandos y el registro de migraciones).
- **Motivo:** D-06. Es una migración que no cambia datos ni respuestas, coherente con el esquema real.
- **Dependencias impactadas:** ninguna. Si no se ejecuta, la API funciona igual (solo sin el índice).

### REF-E11-03 — Unidad de trabajo evento + eucaristía con TypeORM, detrás del mismo puerto

- **Archivos afectados:**
  - Nuevos: `src/infrastructure/transactions/typeorm-eventos-transaction.js`, `src/infrastructure/repositories/typeorm-evento-repository.js`, `test/typeorm-eventos.test.js`.
  - Modificado: `src/main/container.js`.
  - Eliminado: `src/infrastructure/transactions/pg-eventos-transaction.js`.
- **Antes:** `PgEventosTransaction` abría la transacción con `withTransaction` y `pg`.
- **Ahora:**
  - **Transacción:** `TypeOrmEventosTransaction` implementa el mismo puerto `EventosTransaction` con `dataSource.transaction(manager => …)`, igual que `TypeOrmSalaryTransaction` del taller. Hace COMMIT si el trabajo termina y ROLLBACK si lanza un error, con las trazas `tx_requested`, `tx_committed` y `tx_failed`.
  - **Bloqueo pesimista (D-17):** la lectura con bloqueo del evento usa el `EntitySchema` (`getRepository('EventoRecord').findOne({ where, lock: { mode: 'pessimistic_write' } })`). TypeORM la traduce a `SELECT … FOR UPDATE`.
  - **Demás consultas:** las del evento y la eucaristía reutilizan los repositorios de `pg` a través de un adaptador. El adaptador ejecuta cada SQL en el `QueryRunner` de la misma transacción.
  - **Casos de uso:** `CrearEvento`, `ActualizarEvento` y `EliminarEvento` no cambiaron. Así se aplica la inversión de dependencias: se cambió el adaptador, no el núcleo.
  - **Inscritos:** la unidad de trabajo inscrito + historial sigue con `pg` (`PgInscritosTransaction`). D-06 pide una sola operación transaccional con TypeORM, como el taller.
- **Tecnología / clase del sílabo:** transacciones ACID y concurrencia pesimista (26/10); ORM (Unidad II); DIP (14/09).
- **Respaldo:**
  - Taller: `typeorm-salary-transaction.js` y PDF del taller, pasos de la transacción.
  - `sem-8-transacciones-observabilidad-conceptos-v2`: diap. 4–5 y 12–13.
  - `typeorm-conceptos-programacion-web-apihr-v2`: diap. 10 (Repository).
- **Motivo:** D-06, D-08 y D-17.
- **Dependencias impactadas:** módulo Eventos; las respuestas no cambian.
- **Pruebas:** 4 nuevas:
  1. Bloqueo con `EntitySchema`.
  2. Consultas en el `QueryRunner` de la transacción.
  3. COMMIT con los dos repositorios del mismo manager.
  4. ROLLBACK ante un fallo.

## Etapa 12 — Verificación final y cierre (13-nov-2026)

### Verificación final

- **Comparación completa contra el sistema original:** 1 607 peticiones sobre las 115 rutas, con los 6 roles más anónimo. Cubre cuerpos vacíos, ids inexistentes y no numéricos, y 300+ casos de negocio escritos por etapa. Se hizo sobre dos copias recién restauradas de `SyS - Backup.sql`, una por sistema.
- **Diferencias:** todas son cambios autorizados:
  - D-15: errores inesperados con 500 genérico (ids no numéricos, claves foráneas, restricciones `CHECK` y `NOT NULL`).
  - D-14: auditoría sin `contrasena_hash`.
  - REF-E4: el login ya no repite `token: null` dentro de `usuario`; una contraseña débil al restablecer responde 400 en lugar de 500.
  - El orden de ids de notificaciones creadas en paralelo, que tampoco es estable en el original.
- **Estado final de la base:** las tablas de todos los módulos escritos en la comparación quedaron idénticas en las dos bases, incluida la tabla `auditoria` con el usuario de cada cambio.
- **Pruebas:** `npm test` da 49 pruebas en verde (repositorios y unidades de trabajo falsos, sin base de datos).
- **Carga de módulos:** los 381 archivos de `src` se cargan sin `require` indefinidos.
- **Frontend:** las 110 llamadas HTTP del frontend tienen ruta en el backend, y los campos enviados y recibidos se revisaron módulo por módulo (etapas 3 a 9). Solo se tocó `mi-perfil` (REF-E4-08, autorizado).

### Estructura final de `backend/`

```
index.js                     inicializa el DataSource de TypeORM y levanta la API
src/
  app.js                     middlewares (traza, CORS, JSON), rutas por fábrica y manejadores de errores
  main/container.js          contenedor de dependencias (composición manual)
  domain/                    entidades inmutables, reglas, errores, puertos y especificaciones
  application/               casos de uso (commands / queries), DTOs y mappers de salida, caché de capillas
  infrastructure/            repositorios pg y TypeORM, mappers de persistencia, transacciones,
                             DataSource + EntitySchema + migraciones, caché, seguridad, correo, PDF, trazas
  presentation/              controladores, rutas, DTOs de entrada, validación, middlewares, errores HTTP
  config/ database/ utils/ assets/
test/                        pruebas con node --test
```

Ya no existen las carpetas `controllers`, `routes`, `services` ni `repositories` del código por capas.

### Puesta en marcha

1. `npm install`.
2. Copiar `.env.example` a `.env` y completar los valores.
3. `npm run db:run` aplica la migración; es opcional y se puede repetir sin efecto.
4. `npm start`. Para las pruebas, `npm test`.

> **Antes de entregar:** el archivo `.env` real contiene la contraseña del correo SMTP y la clave JWT. No debe ir en el entregable (D-12); se entrega `.env.example`. El paquete generado en esta etapa ya lo excluye, junto con `node_modules`.

### Preguntas no críticas pendientes

Ninguna bloquea el funcionamiento. Son ajustes de pulido que el equipo puede decidir después. Mientras tanto, se dejó lo que conserva el comportamiento original.

> **Actualización (13-nov-2026):** el equipo pidió aplicar la opción alternativa de las ocho preguntas. Quedaron resueltas en la Etapa 13 (D-P01 a D-P08); la tabla se conserva como historial.

| ID | Tema | Situación actual | Opción alternativa |
|---|---|---|---|
| P-01 | `ErrorPermiso` (403) | Se agregó como subtipo de `ErrorNegocio`, igual que los tres de la Clase 6, para conservar los 403 del original. | Quitarlo y responder 400. Cambiaría códigos que el frontend hoy recibe. |
| P-02 | `rol_beneficiario` inválido | La base lo rechaza y la API responde 500 genérico (D-15). Antes respondía 400 con el texto de la restricción. | Validar en el DTO de entrada con la lista `Bautizando`, `Tercero`, `Conyuge` y responder 400 con un mensaje claro. El frontend solo envía roles válidos. |
| P-03 | Cierre de un mes en curso | Responde 409 con `ErrorDuplicado`, porque el original respondía 409 a todo fallo del cierre. | Usar `ErrorNegocio` (400): es más preciso, pero cambia el código. |
| P-04 | `codigo_recuperacion_hash` en auditoría | D-14 solo pidió ocultar `contrasena_hash`. El hash del código de recuperación también aparece en `detalle`. | Agregarlo a la lista de campos ocultos del DTO (una línea). |
| P-05 | `npm run db:show` no imprime | El logger del taller deja `logMigration` vacío; el estado se ve en `typeorm_migrations`. | Registrar las migraciones en la traza. Se apartaría del taller. |
| P-06 | `GET /` | Sigue respondiendo `arquitectura: 'routes, controllers, services, repositories, database'`. | Actualizar el texto a la arquitectura hexagonal. Cambia una respuesta. |
| P-07 | Errores de clave foránea | Por D-15, borrar una capilla, persona o solicitud con registros relacionados responde 500 genérico. Antes mostraba el texto de PostgreSQL. | Traducir el SQLSTATE `23503` a `ErrorNegocio` con un mensaje como "No se puede eliminar: tiene registros relacionados" (409 o 400), del mismo modo que se tradujo `P0001` en REF-E7-01. |
| P-08 | Envíos masivos de notificaciones | Se crean en paralelo (`Promise.all`), como el original. Si una falla, las demás pueden quedar creadas. | Crearlas en una transacción. No está pedido en D-08. |

### Resumen por etapa

| Etapa | Contenido | Entradas |
|---|---|---|
| E0 | Análisis y preguntas | Q-01 a Q-12 |
| E1 | Base técnica: CommonJS, `.env.example`, pool, contenedor | REF-E1-xx |
| E2 | Trazabilidad (`requestId`) y middleware de excepciones | REF-E2-xx |
| E3 | Módulo piloto Usuarios en hexagonal | REF-E3-xx |
| E4 | Auth (hasher y token como puertos) y corrección de "Mi perfil" | REF-E4-xx |
| E5 | Capillas y Personas | REF-E5-xx |
| E6 | Eucaristías, Eventos (transacción + bloqueo) e Intenciones | REF-E6-xx |
| E7 | Catequesis (transacción + bloqueo), errores `P0001` | REF-E7-xx |
| E8 | Solicitudes, Beneficiarios, Certificados (PDF por puerto), Documentos | REF-E8-xx |
| E9 | Finanzas, Comunicados, Notificaciones, Actas, Auditoría (D-14), Estadísticas | REF-E9-xx |
| E10 | Caché Cache-Aside de capillas | REF-E10-xx |
| E11 | TypeORM: DataSource, EntitySchema, migración y transacción de eventos | REF-E11-xx |
| E12 | Verificación final y cierre | — |
| E13 | Opciones alternativas de P-01 a P-08 | REF-E13-xx |

## Etapa 13 — Aplicación de las opciones alternativas de las preguntas no críticas (13-nov-2026)

**Indicación del equipo:** "realiza todas las opciones alternativas que sugieres para las preguntas no críticas pendientes". Cada decisión se registra como `D-P{nn}`, con el número de la pregunta `P-{nn}` que responde.

**Verificación de la etapa:**
- **Comparación contra el original:** 1 609 peticiones. Además de las diferencias ya autorizadas (D-14, D-15, Etapa 4), aparecen solo las que piden estas ocho decisiones:
  - 18 respuestas pasan de 403 a 400 (D-P01), con el mismo cuerpo.
  - 2 pasan de 409 a 400 (D-P03), con el mismo cuerpo.
  - 5 eliminaciones con registros relacionados pasan de 500 a 400 con un mensaje claro (D-P07).
  - 2 respuestas 400 cambian su mensaje por el del rol de beneficiario (D-P02).
  - `GET /` cambia el texto de `arquitectura` (D-P06).
  - La auditoría tampoco muestra `codigo_recuperacion_hash` (D-P04).
- **Estado final de la base:** `notificaciones`, `beneficiarios_solicitud`, `auditoria` y los conteos de las demás tablas quedaron idénticos en las dos bases.
- **Frontend:** no compara códigos 400, 403 ni 409 (solo un 404 en catequesis, que no cambia). Muestra el campo `mensaje` de la respuesta, y ese campo conserva el mismo texto en todos los casos de D-P01 y D-P03. No hizo falta tocar el frontend.
- `npm test`: 52 pruebas en verde (3 nuevas y 6 ajustadas).

### REF-E13-01 — Se retira `ErrorPermiso`; las reglas de alcance responden 400 (D-P01)

- **Archivos afectados:**
  - Eliminado: `src/domain/errors/error-permiso.js`.
  - Nuevo: `src/domain/errors/sin-permiso.js`.
  - Casos de uso: `reglas-evento`, `reglas-acta`, `reglas-comunicado`, `actualizar-fondo`, `registrar-` y `actualizar-movimiento-financiero`, `revisar-donacion`, `eliminar-documento`, `obtener-documento-por-id`, `obtener-acta-por-id`.
  - Controladores: `evento`, `acta`, `comunicado`, `movimiento-financiero`.
  - Pruebas: `test/eventos.test.js`, `test/sacramentos.test.js`, `test/finanzas-comunicacion.test.js`.
- **Antes:** `ErrorPermiso` era un cuarto subtipo de `ErrorNegocio` con status 403, que la diapositiva no tiene.
- **Ahora:**
  - La jerarquía queda como en la Clase 6: `ErrorNegocio` (400), `ErrorNoEncontrado` (404) y `ErrorDuplicado` (409).
  - `sinPermiso(mensaje)` crea un `ErrorNegocio` con `codigo: 'SIN_PERMISO'`. No es una clase nueva.
  - Los cuerpos de respuesta no cambian. En Movimientos, el controlador usa `esSinPermiso` para que la falta de permisos siga respondiendo solo con su mensaje, y no con el mensaje general de la operación.
  - Siguen respondiendo 403 los rechazos por rol del middleware `autorizarRoles` (no pasan por los errores de dominio).
- **Tecnología / clase del sílabo:** excepciones de dominio (30/09).
- **Respaldo:** `Clase 6`, diap. 12 ("Tipología de Excepciones de Dominio").
- **Motivo:** D-P01 (fidelidad a la jerarquía de la diapositiva).
- **Dependencias impactadas:** ninguna en el frontend (ver verificación).
- **Cambio de comportamiento (autorizado en D-P01):** las reglas de alcance de los casos de uso responden 400 en lugar de 403.

### REF-E13-02 — Validación de `rol_beneficiario` en el DTO de entrada (D-P02)

- **Archivos afectados:** `src/domain/rules/beneficiarios.js` (nuevo), `src/presentation/dtos/sacramentos-inputs.js`.
- **Antes:** un rol fuera de los admitidos llegaba a la base, que lo rechazaba (500 genérico por D-15).
- **Ahora:** el DTO de beneficiario y el de solicitud (por cada beneficiario) exigen `Bautizando`, `Tercero` o `Conyuge`, la misma lista de la restricción `CHECK`. Responde 400 con `Rol de beneficiario inválido. Roles permitidos: …`. La regla va después de la de cédula, así que los mensajes anteriores conservan su orden.
- **Tecnología / clase del sílabo:** validación de DTO (19/10).
- **Respaldo:** `diapositivas-clase-5-dtos-mapeo-cqrs-v4`; taller, `validation`.
- **Motivo:** D-P02.
- **Dependencias impactadas:** el frontend solo envía esos tres roles.
- **Cambio de comportamiento (autorizado en D-P02):** con un rol inválido, este mensaje sale antes que las reglas de negocio del beneficiario.

### REF-E13-03 — Cierre de un mes en curso como `ErrorNegocio` (D-P03)

- **Archivos afectados:** `src/application/use-cases/commands/generar-cierre-mes.js`, `src/presentation/controllers/cierre-mes.controller.js`.
- **Antes / ahora:** el mes en curso o futuro lanzaba `ErrorDuplicado` (409); ahora lanza `ErrorNegocio` (400). El cierre repetido sigue siendo `ErrorDuplicado` (409). El cuerpo (`{ mensaje: 'Error al generar cierre mensual', error: … }`) no cambia.
- **Tecnología / clase del sílabo / respaldo:** las de REF-E13-01.
- **Motivo:** D-P03.
- **Dependencias impactadas:** ninguna.

### REF-E13-04 — La auditoría oculta también `codigo_recuperacion_hash` (D-P04)

- **Archivos afectados:** `src/application/dtos/registro-auditoria-response.dto.js`.
- **Antes / ahora:** la lista de campos ocultos de `detalle` tenía solo `contrasena_hash`; ahora incluye `codigo_recuperacion_hash`. El registro en la base no cambia.
- **Tecnología / clase del sílabo / respaldo:** las de REF-E9-04.
- **Motivo:** D-P04.
- **Dependencias impactadas:** ninguna (el frontend no lee ese campo).

### REF-E13-05 — Las migraciones se registran en la traza (D-P05)

- **Archivos afectados:** `src/infrastructure/observability/typeorm-trace-logger.js`.
- **Antes:** `logSchemaBuild` y `logMigration` estaban vacíos, como en el taller, y `npm run db:show` no mostraba nada.
- **Ahora:** los dos escriben una línea `migration`. `db:show` muestra `[X] 1 AddIndiceEventosFechaHora…` (o `[ ]` si está pendiente) y `db:run` muestra `No migrations are pending` o la migración ejecutada.
- **Tecnología / clase del sílabo:** observabilidad (28/10); migraciones (Unidad II).
- **Respaldo:** taller, `typeorm-trace-logger.js`. Es la única diferencia con ese archivo y está comentada en el código.
- **Motivo:** D-P05.
- **Dependencias impactadas:** ninguna.

### REF-E13-06 — Texto de `GET /` (D-P06)

- **Archivos afectados:** `src/app.js`.
- **Antes / ahora:** `arquitectura: 'routes, controllers, services, repositories, database'` pasa a `'hexagonal: domain, application, infrastructure, presentation'`.
- **Motivo:** D-P06. El frontend no usa esta ruta.

### REF-E13-07 — Eliminar un registro con datos relacionados responde 400 con mensaje claro (D-P07)

- **Archivos afectados:** `src/infrastructure/database/errores-postgres.js` y el método `eliminar` de los 17 repositorios `postgres-*` que llaman a una función `fn_eliminar_*`.
- **Antes:** la violación de clave foránea llegaba al middleware y respondía 500 genérico (D-15).
- **Ahora:**
  - `traducirErrorPostgres` convierte el SQLSTATE `23503` en `ErrorNegocio('No se puede eliminar: tiene registros relacionados')`, pero solo cuando el error es de borrado (`update or delete on table …`).
  - Insertar una referencia inexistente sigue siendo un error inesperado (500), porque ese mensaje no le correspondería.
  - Los `eliminar` usan `consultarConReglas`, igual que se hizo con `P0001` en REF-E7-01.
- **Tecnología / clase del sílabo:** excepciones (30/09); Repository (05/10).
- **Respaldo:** `Clase 6`, diap. 11–12; REF-E7-01.
- **Motivo:** D-P07.
- **Dependencias impactadas:** el frontend muestra `mensaje`, así que ahora el usuario ve la causa.

### REF-E13-08 — Notificaciones a varios destinatarios en una transacción (D-P08)

- **Archivos afectados:**
  - `src/domain/ports/notificacion-repository.js`, `src/infrastructure/repositories/postgres-notificacion-repository.js` (`crearVarias`).
  - Casos de uso: `enviar-notificacion-miembros`, `notificar-sacerdote`, `notificar-coordinador-nuevo-miembro`, `notificar-tesorero-por-movimiento`, `reglas-comunicado`, `crear-comunicado`, `actualizar-comunicado`.
  - `src/main/container.js`.
- **Antes:** cada destinatario se insertaba por separado y en paralelo (`Promise.all`). Si una inserción fallaba, las demás podían quedar creadas.
- **Ahora:** `crearVarias(ids, titulo, mensaje)` inserta todas dentro de `withTransaction` (el del taller): o se crean todas, o ROLLBACK. Se insertan en orden, así que los ids ya no dependen de la concurrencia. Las notificaciones a un solo usuario siguen usando `crear`.
- **Tecnología / clase del sílabo:** transacciones ACID, atomicidad (26/10).
- **Respaldo:** `sem-8-transacciones-observabilidad-conceptos-v2`, diap. 4–5; taller, `with-transaction.js`.
- **Motivo:** D-P08.
- **Dependencias impactadas:** el contenido y los destinatarios son los mismos (tabla `notificaciones` idéntica en la comparación).
- **Nota:** el comunicado (o el movimiento) se guarda antes del envío, en su propia operación. Si el envío falla, el registro ya guardado permanece y la API responde error. Unir ambas cosas en una sola transacción sería una tercera unidad de trabajo, que D-08 no incluye.

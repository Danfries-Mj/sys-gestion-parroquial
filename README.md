# Sistema de Gestión Parroquial (SyS)

Parroquia Nuestra Señora de Guadalupe y sus capillas. Proyecto final «Sistema de Misión Crítica: Ingeniería de Evidencia, Seguridad, Verificación, Configuración y Calidad».

## Estructura (monorepo)

| Carpeta | Contenido | Estado |
| --- | --- | --- |
| `backend/` | API REST Node.js (Express), arquitectura hexagonal + CQRS, PostgreSQL, TypeORM | Refactorizado (`v2.0.0-alpha.1`) |
| `frontend/` | Aplicación web Angular | En uso |
| `mobile/` | Aplicación móvil Ionic + Angular + Capacitor | Pendiente de desarrollo |
| `docs/` | Informe, especificaciones, modelos, matrices y evidencias | Por poblar |

El historial de la refactorización está en [`backend/CHANGELOG_REFACTORIZACION.md`](backend/CHANGELOG_REFACTORIZACION.md).

## Versiones y líneas base

| Tag | Línea base | Descripción |
| --- | --- | --- |
| `v1.0.0` | LB-0 | Versión 1.0 auditada en «Software bajo juicio» (historia reconstruida, sin `.env`) |
| `v2.0.0-alpha.1` | — | Backend refactorizado; aún no es línea base |
| `v2.0.0` | LB-1 (planificada) | Defectos Mayores corregidos + app móvil, antes del RFC de MFA |
| `v2.1.0` | LB-2 (planificada) | Después del RFC-01 (autenticación multifactor) |

## Puesta en marcha (desarrollo)

Requisitos: Node.js 20+, PostgreSQL 14+.

```bash
# Backend
cd backend
cp .env.example .env      # completar valores propios; .env no se versiona
npm install
npm run db:run            # migraciones TypeORM
npm start                 # http://localhost:3000
npm test                  # pruebas con node --test

# Frontend web
cd ../frontend
npm install
npm start                 # http://localhost:4200
```

La base de datos se restaura desde el respaldo SQL del proyecto (ver `docs/`).

## Seguridad

Nunca subas archivos `.env`, claves, tokens ni keystores. El `.gitignore` los excluye, pero revisa `git status` antes de cada commit. Las convenciones de ramas, commits y tags están en [`CONTRIBUTING.md`](CONTRIBUTING.md).

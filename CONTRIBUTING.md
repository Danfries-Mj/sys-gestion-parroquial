# Convenciones de configuración y cambios

## Ramas

| Rama | Uso | Se integra en |
| --- | --- | --- |
| `main` | Solo líneas base y releases etiquetados. Protegida: sin push directo | — |
| `develop` | Integración continua del trabajo del equipo | `main` (al cerrar una línea base) |
| `feature/RF-xx-descripcion` | Funcionalidad nueva ligada a un requisito | `develop` |
| `fix/DEF-xx-descripcion` | Corrección de un defecto de la auditoría | `develop` |
| `hotfix/RFC-xx-descripcion` | Cambio de emergencia aprobado (por ejemplo, RFC-01 MFA) | `develop` y luego `main` |
| `docs/descripcion` | Documentación, especificaciones, modelos | `develop` |

Toda integración se hace por pull request con al menos una revisión de otro integrante.

## Mensajes de commit

```
tipo(alcance): resumen en imperativo [IDs de trazabilidad]

Cuerpo: qué cambió y por qué. Referencia a la solicitud de cambio o decisión.
```

- `tipo`: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `perf`, `security`.
- `alcance`: módulo (`finanzas`, `catequesis`, `auth`, `mobile`, …).
- IDs: requisito (`RF-FIN-01`), defecto (`DEF-03`), cambio (`RFC-01`, `REF-E4-06`), decisión (`D-DOC-05`).

Ejemplo: `fix(catequesis): valida la capilla del revisor al aprobar inscripciones [DEF-03][RF-CAT-04]`

## Tags y releases

- Formato SemVer: `vMAYOR.MENOR.PARCHE` (prereleases: `-alpha.N`, `-rc.N`).
- Las líneas base usan tags anotados cuyo mensaje empieza con `LB-n:`.
- Cada release adjunta: informe en PDF, APK firmado (cuando exista), reportes de pruebas, hoja de métricas y el SHA-256 de cada archivo.

## Solicitudes de cambio

Todo cambio posterior a una línea base empieza como issue con la plantilla **RFC** (origen, impacto, decisión, artefactos afectados, versión y evidencia de verificación). El pull request que lo implementa referencia el issue (`Closes #n`).

## Secretos

Nunca se versionan `.env`, claves, tokens ni keystores. Si un secreto llega a un commit, se rota de inmediato aunque el commit se elimine.

# Aplicación móvil (pendiente)

Stack elegido: **Ionic + Angular + Capacitor**, Android 10 (API 29) a Android 15. iOS queda fuera de alcance.

Esta carpeta recibirá el proyecto Ionic. Consumirá la misma API del `backend/` que la web, sin duplicar reglas de negocio.

Procesos funcionales previstos (sección 14.5):

1. Donación con foto del comprobante (Laico → validación del Tesorero).
2. Solicitud de sacramento con documentos y seguimiento por estado (Laico).
3. Revisión de inscripciones de catequesis (Catequista).

Para crearla, desde la raíz del repositorio y en una rama `feature/mobile-base`:

```bash
npm install -g @ionic/cli
ionic start mobile tabs --type=angular --capacitor
cd mobile && npx cap add android
```

Antes de crear el proyecto, verifica con `npm view @ionic/angular peerDependencies` que la versión de Angular que vas a usar esté soportada (decisión pendiente Q-DOC-B02).

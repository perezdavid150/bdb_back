# Release Approval System

## Descripción

Este proyecto implementa un **motor de decisión para aprobación de releases**, que evalúa automáticamente si un Pull Request puede ser desplegado o requiere revisión manual.

El sistema analiza información proveniente de GitHub (PR + checks) y aplica un conjunto de reglas de negocio para determinar el estado del release.

---

## Testing

Se implementaron tests con **Jest**:

Ejecutar:

```bash
npm test
```

---

## Para ejecutar

```bash
npm install
npm run dev
```

---

## Variables de entorno

Crear archivo `.env`:

```
GITHUB_TOKEN=TOKEN_DESDE_GIT_TOKENS
PORT=3000
MAIN_URL=/api/v1
BASE_URL=https://api.github.com
SERVICE=gmail
USER=usuario
PASS=PASS
FROM=FROM

```
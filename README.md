# 🚀 Monorepo Template - TypeScript + React + Express

Plantilla de monorepo con pnpm workspaces lista para usar.

## 📦 Estructura

```
packages/
  ├── backend/     - API con Express + TypeScript
  ├── frontend/    - React + Vite + TypeScript
  └── shared/      - Types, DTOs, utils compartidos
```

## 🛠️ Stack

- **Package Manager**: pnpm + workspaces
- **Linter/Formatter**: Biome
- **Frontend**: React 18, Vite, TypeScript
- **Backend**: Express, TypeScript, tsx
- **Shared**: Types e interfaces compartidos

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
pnpm install

# Desarrollo (backend + frontend simultáneamente)
pnpm dev

# Solo backend
pnpm dev:back

# Solo frontend
pnpm dev:front

# Build de todo
pnpm build

# Formatear código
pnpm format

# Verificar código
pnpm check
```

## 📁 Shared Package

El paquete `shared` contiene:

- `/types` - Interfaces y tipos
- `/dtos` - Data Transfer Objects
- `/constants` - Constantes y enums
- `/utils` - Funciones de utilidad
- `/schemas` - Schemas de validación
- `/errors` - Clases de error
- `/config` - Configuración compartida

Uso:
```typescript
import { User, ApiResponse } from '@monorepo-root/shared';
```

## 🎯 Features

- ✅ Monorepo con workspaces
- ✅ Hot reload en desarrollo
- ✅ TypeScript estricto
- ✅ Biome para linting y formato
- ✅ Path aliases configurados
- ✅ Proxy de desarrollo configurado
- ✅ Auto-organización de imports

## 📝 Configuración

- **Frontend**: Puerto 5173, proxy a backend en `/api`
- **Backend**: Puerto 3000
- **Formato**: Tabs, 100 caracteres, comillas dobles

## 🔧 Personalización

1. Cambiar nombre del proyecto en todos los `package.json`
2. Actualizar configuración de Biome si es necesario
3. Modificar puertos en `vite.config.ts` y backend

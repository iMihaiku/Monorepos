# @monorepo-root/shared

Paquete compartido entre backend y frontend con tipos, interfaces y utilidades comunes.

## 📁 Estructura

```
src/
├── types/       - Types e interfaces (User, Product, etc.)
├── dtos/        - Data Transfer Objects (CreateUserDto, LoginRequestDto, etc.)
├── constants/   - Constantes y enums (UserRole, HttpStatus, ErrorCodes, etc.)
├── utils/       - Funciones de utilidad (formatDate, validateEmail, etc.)
├── schemas/     - Schemas de validación Zod/Yup (userSchema, loginSchema, etc.)
├── errors/      - Clases de error personalizadas (ValidationError, NotFoundError, etc.)
└── config/      - Configuración compartida (API_ENDPOINTS, DEFAULT_VALUES, etc.)
```

## 📝 Uso

```typescript
// En backend o frontend
import { User, ApiResponse, UserRole } from '@monorepo-root/shared';
```

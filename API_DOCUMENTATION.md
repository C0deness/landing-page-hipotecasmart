# Documentación de la API - Integración con ERP

## Configuración

Para conectar la landing page con tu ERP, necesitas configurar las siguientes variables de entorno.

### Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto con el siguiente contenido:

```env
# URL base de tu API del ERP
# Ejemplo: http://localhost:3002 o https://api.tudominio.com
ERP_API_URL=http://localhost:3002

# API Key para autenticación con el ERP (opcional)
# Si tu ERP requiere autenticación, añade la clave aquí
ERP_API_KEY=tu_api_key_aqui
```

### Endpoints de la API

#### 1. Crear Lead (`POST /api/leads`)

Endpoint que recibe los datos del formulario de consulta hipotecaria y los envía al ERP.

**Datos que se envían al ERP:**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "telefono": "600000000",
  "tipoHipoteca": "Hipoteca de Compra",
  "mensaje": "Mensaje opcional del usuario",
  "fecha": "2025-10-15T12:00:00.000Z",
  "origen": "Landing Page - Hipoteca Smart",
  "tipo": "Lead Hipotecario"
}
```

**Endpoint del ERP esperado:** `POST {ERP_API_URL}/api/leads`

#### 2. Crear Colaborador (`POST /api/collaborators`)

Endpoint que recibe los datos del formulario de colaborador y los envía al ERP.

**Datos que se envían al ERP:**
```json
{
  "nombre": "María García",
  "email": "maria@ejemplo.com",
  "telefono": "600000001",
  "sector": "Inmobiliario",
  "experiencia": "5 años en el sector",
  "mensaje": "Mensaje opcional",
  "fecha": "2025-10-15T12:00:00.000Z",
  "origen": "Landing Page - Hipoteca Smart",
  "tipo": "Colaborador"
}
```

**Endpoint del ERP esperado:** `POST {ERP_API_URL}/api/collaborators`

## Implementación en tu ERP

En tu ERP, necesitas crear estos dos endpoints que acepten POST requests:

### Estructura esperada del ERP

#### Endpoint de Leads: `POST /api/leads`

**Headers esperados:**
- `Content-Type: application/json`
- `Authorization: Bearer {ERP_API_KEY}` (si usas API_KEY)
- `X-API-Key: {ERP_API_KEY}` (alternativa)

**Body esperado:**
```typescript
interface Lead {
  nombre: string;
  email: string;
  telefono: string;
  tipoHipoteca: string;
  mensaje?: string;
  fecha: string;
  origen: string;
  tipo: "Lead Hipotecario";
}
```

**Respuesta esperada:**
```json
{
  "success": true,
  "leadId": "12345",
  "message": "Lead creado correctamente"
}
```

#### Endpoint de Colaboradores: `POST /api/collaborators`

**Headers esperados:**
- `Content-Type: application/json`
- `Authorization: Bearer {ERP_API_KEY}` (si usas API_KEY)
- `X-API-Key: {ERP_API_KEY}` (alternativa)

**Body esperado:**
```typescript
interface Collaborator {
  nombre: string;
  email: string;
  telefono: string;
  sector?: string;
  experiencia?: string;
  mensaje?: string;
  fecha: string;
  origen: string;
  tipo: "Colaborador";
}
```

**Respuesta esperada:**
```json
{
  "success": true,
  "collaboratorId": "12345",
  "message": "Colaborador creado correctamente"
}
```

## Modo Desarrollo (sin ERP)

Si no has configurado el ERP aún, los datos se mostrarán en la consola del servidor de Next.js para que puedas verificar que se están capturando correctamente.

## Testing

Puedes probar los endpoints directamente:

```bash
# Probar endpoint de leads
curl -X GET http://localhost:3001/api/leads

# Probar endpoint de colaboradores
curl -X GET http://localhost:3001/api/collaborators
```

Esto te indicará si el ERP está configurado o no.

## Manejo de Errores

- Si el ERP no está disponible, los datos se guardan localmente (en consola) y el usuario recibe confirmación
- Si hay error de validación (campos faltantes, email inválido), se retorna error 400
- Si hay error del servidor, se retorna error 500
- El usuario siempre recibe feedback, incluso si el ERP falla (para no perder leads)

## Seguridad

- Las variables de entorno nunca se exponen al cliente
- La validación se realiza en el servidor
- Los emails se normalizan (lowercase, trim)
- Los teléfonos se limpian (trim)



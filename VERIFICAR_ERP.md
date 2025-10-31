# Cómo Verificar las APIs de tu ERP

## Método 1: Desde la Terminal (Script Automático)

He creado un script que puedes ejecutar:

```bash
./test-erp-api.sh
```

El script te pedirá la URL de tu ERP y probará ambos endpoints.

## Método 2: Usando curl Manualmente

### Verificar Endpoint de Leads

```bash
curl -X POST http://localhost:3002/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "email": "juan@test.com",
    "telefono": "600000000",
    "tipoHipoteca": "Hipoteca de Compra",
    "mensaje": "Test",
    "fecha": "2025-10-15T12:00:00.000Z",
    "origen": "Landing Page - Hipoteca Smart",
    "tipo": "Lead Hipotecario"
  }'
```

### Verificar Endpoint de Colaboradores

```bash
curl -X POST http://localhost:3002/api/collaborators \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "María García",
    "email": "maria@test.com",
    "telefono": "600000001",
    "sector": "Inmobiliario",
    "experiencia": "5 años",
    "mensaje": "Test",
    "fecha": "2025-10-15T12:00:00.000Z",
    "origen": "Landing Page - Hipoteca Smart",
    "tipo": "Colaborador"
  }'
```

## Método 3: Desde el Navegador (GET)

Si tu ERP tiene endpoints GET para verificar:

```
http://localhost:3002/api/leads
http://localhost:3002/api/collaborators
```

## Método 4: Usando Postman o Thunder Client

### Configuración para Postman:

1. **POST Request a Leads:**
   - URL: `http://localhost:3002/api/leads`
   - Method: `POST`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
   ```json
   {
     "nombre": "Test User",
     "email": "test@test.com",
     "telefono": "600000000",
     "tipoHipoteca": "Hipoteca de Compra",
     "mensaje": "Test",
     "fecha": "2025-10-15T12:00:00.000Z",
     "origen": "Landing Page - Hipoteca Smart",
     "tipo": "Lead Hipotecario"
   }
   ```

2. **POST Request a Colaboradores:**
   - URL: `http://localhost:3002/api/collaborators`
   - Method: `POST`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
   ```json
   {
     "nombre": "Test Collaborator",
     "email": "collab@test.com",
     "telefono": "600000001",
     "sector": "Inmobiliario",
     "experiencia": "5 años",
     "mensaje": "Test",
     "fecha": "2025-10-15T12:00:00.000Z",
     "origen": "Landing Page - Hipoteca Smart",
     "tipo": "Colaborador"
   }
   ```

## Método 5: Desde la Landing Page

Puedes probar los endpoints de la landing directamente:

```bash
# Verificar que las APIs de la landing funcionan
curl http://localhost:3001/api/leads
curl http://localhost:3001/api/collaborators
```

Esto te dirá si el ERP está configurado o no.

## Método 6: Ver Logs del ERP

Si tu ERP está corriendo, revisa los logs para ver las peticiones que recibe:

```bash
# Si tu ERP está en otro terminal, verás las peticiones ahí
```

## Qué Deberías Ver

### Respuesta Exitosa del ERP:
```json
{
  "success": true,
  "leadId": "12345",
  "message": "Lead creado correctamente"
}
```

### Si el ERP no está corriendo:
```json
{
  "error": "ECONNREFUSED" o "Network error"
}
```

### Si el endpoint no existe (404):
```
404 Not Found
```

## Consejos

1. **Asegúrate de que tu ERP esté corriendo** antes de probar
2. **Verifica el puerto** - si tu ERP corre en otro puerto, ajústalo
3. **Revisa CORS** - tu ERP debe permitir peticiones desde `http://localhost:3001`
4. **Si usas autenticación**, incluye el header `Authorization` o `X-API-Key`

## Verificar Variables de Entorno

Para ver si tu landing tiene configurado el ERP:

```bash
# En el proyecto de la landing
cat .env.local
```

Deberías ver:
```
ERP_API_URL=http://localhost:3002
ERP_API_KEY=tu_key_aqui
```



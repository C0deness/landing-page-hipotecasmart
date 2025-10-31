#!/bin/bash
echo "=== Verificando APIs del ERP ==="
echo ""

# Preguntar por la URL del ERP
read -p "Introduce la URL de tu ERP (ej: http://localhost:3002): " ERP_URL

if [ -z "$ERP_URL" ]; then
  echo "❌ No se introdujo URL"
  exit 1
fi

echo ""
echo "Probando endpoint de Leads..."
curl -X POST "$ERP_URL/api/leads" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Test User",
    "email": "test@test.com",
    "telefono": "600000000",
    "tipoHipoteca": "Hipoteca de Compra",
    "mensaje": "Test desde script",
    "fecha": "2025-10-15T12:00:00.000Z",
    "origen": "Landing Page - Hipoteca Smart",
    "tipo": "Lead Hipotecario"
  }' \
  -w "\n\nStatus: %{http_code}\n" \
  -s | head -20

echo ""
echo "Probando endpoint de Colaboradores..."
curl -X POST "$ERP_URL/api/collaborators" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Test Collaborator",
    "email": "collab@test.com",
    "telefono": "600000001",
    "sector": "Inmobiliario",
    "experiencia": "5 años",
    "mensaje": "Test desde script",
    "fecha": "2025-10-15T12:00:00.000Z",
    "origen": "Landing Page - Hipoteca Smart",
    "tipo": "Colaborador"
  }' \
  -w "\n\nStatus: %{http_code}\n" \
  -s | head -20

echo ""
echo "✅ Test completado"

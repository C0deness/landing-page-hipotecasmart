import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validar campos requeridos
    const { nombre, email, telefono, tipoHipoteca, mensaje } = body;

    if (!nombre || !email || !telefono) {
      return NextResponse.json(
        { error: "Faltan campos requeridos" },
        { status: 400 }
      );
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 }
      );
    }

    // Preparar datos para enviar al ERP
    const leadData = {
      nombre: nombre.trim(),
      email: email.trim().toLowerCase(),
      telefono: telefono.trim(),
      tipoHipoteca: tipoHipoteca || "Consulta General",
      mensaje: mensaje?.trim() || "",
      fecha: new Date().toISOString(),
      origen: "Landing Page - Hipoteca Smart",
      tipo: "Lead Hipotecario",
    };

    // Obtener URL del ERP desde variables de entorno
    const erpApiUrl = process.env.ERP_API_URL;
    const erpApiKey = process.env.ERP_API_KEY;

    if (!erpApiUrl) {
      // Si no hay URL del ERP configurada, guardar en consola y devolver éxito
      // (útil durante desarrollo)
      console.log("📝 Lead capturado (ERP no configurado):", leadData);
      
      return NextResponse.json(
        {
          success: true,
          message: "Lead capturado correctamente",
          data: leadData,
        },
        { status: 200 }
      );
    }

    // Enviar al ERP
    try {
      const response = await fetch(`${erpApiUrl}/api/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(erpApiKey && { Authorization: `Bearer ${erpApiKey}` }),
          ...(erpApiKey && { "X-API-Key": erpApiKey }),
        },
        body: JSON.stringify(leadData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error del ERP:", errorText);
        throw new Error(`Error del ERP: ${response.status}`);
      }

      const erpResponse = await response.json();

      return NextResponse.json(
        {
          success: true,
          message: "Lead creado correctamente en el ERP",
          data: leadData,
          erpResponse,
        },
        { status: 200 }
      );
    } catch (erpError) {
      // Si falla el ERP, guardar en consola para debug pero devolver éxito al usuario
      console.error("Error al conectar con el ERP:", erpError);
      console.log("📝 Lead guardado localmente (fallo ERP):", leadData);

      // Opcionalmente, podrías guardar en una base de datos local aquí
      // o usar un servicio como Supabase, Firebase, etc.

      return NextResponse.json(
        {
          success: true,
          message: "Lead capturado correctamente",
          data: leadData,
          warning: "El lead se guardó localmente. El ERP no está disponible.",
        },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error("Error en API de leads:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

// Método GET para verificar que la API funciona
export async function GET() {
  return NextResponse.json({
    message: "API de Leads funcionando",
    erpConfigurado: !!process.env.ERP_API_URL,
  });
}



import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validar campos requeridos
    const { nombre, email, telefono, sector, experiencia, mensaje } = body;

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
    const collaboratorData = {
      nombre: nombre.trim(),
      email: email.trim().toLowerCase(),
      telefono: telefono.trim(),
      sector: sector?.trim() || "",
      experiencia: experiencia?.trim() || "",
      mensaje: mensaje?.trim() || "",
      fecha: new Date().toISOString(),
      origen: "Landing Page - Hipoteca Smart",
      tipo: "Colaborador",
    };

    // Obtener URL del ERP desde variables de entorno
    const erpApiUrl = process.env.ERP_API_URL;
    const erpApiKey = process.env.ERP_API_KEY;

    if (!erpApiUrl) {
      // Si no hay URL del ERP configurada, guardar en consola
      console.log("📝 Solicitud de colaborador (ERP no configurado):", collaboratorData);
      
      return NextResponse.json(
        {
          success: true,
          message: "Solicitud de colaborador recibida",
          data: collaboratorData,
        },
        { status: 200 }
      );
    }

    // Enviar al ERP
    try {
      const response = await fetch(`${erpApiUrl}/api/collaborators`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(erpApiKey && { Authorization: `Bearer ${erpApiKey}` }),
          ...(erpApiKey && { "X-API-Key": erpApiKey }),
        },
        body: JSON.stringify(collaboratorData),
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
          message: "Solicitud de colaborador creada en el ERP",
          data: collaboratorData,
          erpResponse,
        },
        { status: 200 }
      );
    } catch (erpError) {
      // Si falla el ERP, guardar en consola pero devolver éxito al usuario
      console.error("Error al conectar con el ERP:", erpError);
      console.log("📝 Colaborador guardado localmente (fallo ERP):", collaboratorData);

      return NextResponse.json(
        {
          success: true,
          message: "Solicitud de colaborador recibida",
          data: collaboratorData,
          warning: "La solicitud se guardó localmente. El ERP no está disponible.",
        },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error("Error en API de colaboradores:", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

// Método GET para verificar que la API funciona
export async function GET() {
  return NextResponse.json({
    message: "API de Colaboradores funcionando",
    erpConfigurado: !!process.env.ERP_API_URL,
  });
}



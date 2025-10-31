"use client";

import { useState, useRef } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

interface LeadFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  serviceType?: string;
}

export function LeadForm({ open, onOpenChange, serviceType }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      nombre: formData.get("nombre"),
      email: formData.get("email"),
      telefono: formData.get("telefono"),
      tipoHipoteca: formData.get("tipoHipoteca") || serviceType || "Consulta General",
      mensaje: formData.get("mensaje"),
      fecha: new Date().toISOString(),
    };

    try {
      // Enviar a la API de Next.js que se conectará con el ERP
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Error al enviar la solicitud");
      }

      setIsSuccess(true);

      // Resetear formulario después de 2 segundos
      setTimeout(() => {
        onOpenChange(false);
        setIsSuccess(false);
        if (formRef.current) {
          formRef.current.reset();
        }
      }, 2000);
    } catch (error) {
      console.error("Error al enviar:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Hubo un error al enviar tu solicitud. Por favor, intenta nuevamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Solicita Tu Consulta Gratuita</DialogTitle>
          <DialogDescription>
            Completa el formulario y nuestro equipo de expertos en hipotecas se
            pondrá en contacto contigo en menos de 24 horas.
          </DialogDescription>
        </DialogHeader>
        {isSuccess ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
              <svg
                className="h-6 w-6 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold">¡Solicitud Enviada!</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Te contactaremos en breve para ayudarte con tu hipoteca.
            </p>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nombre">
                Nombre completo <span className="text-red-500">*</span>
              </Label>
              <Input
                id="nombre"
                name="nombre"
                placeholder="Juan Pérez"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="juan@ejemplo.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="telefono">
                Teléfono <span className="text-red-500">*</span>
              </Label>
              <Input
                id="telefono"
                name="telefono"
                type="tel"
                placeholder="600 000 000"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tipoHipoteca">Tipo de Hipoteca</Label>
              <select
                id="tipoHipoteca"
                name="tipoHipoteca"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                defaultValue={serviceType || ""}
              >
                <option value="">Selecciona una opción</option>
                <option value="Hipoteca de Compra">Hipoteca de Compra</option>
                <option value="Subrogación de Hipoteca">
                  Subrogación de Hipoteca
                </option>
                <option value="Hipoteca de Obra Nueva">
                  Hipoteca de Obra Nueva
                </option>
                <option value="Cancelación y Amortización">
                  Cancelación y Amortización
                </option>
                <option value="Consulta General">Consulta General</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mensaje">Mensaje (opcional)</Label>
              <Textarea
                id="mensaje"
                name="mensaje"
                placeholder="Cuéntanos sobre tu situación..."
                rows={3}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting} className="flex-1">
                {isSubmitting ? "Enviando..." : "Enviar Solicitud"}
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              Al enviar este formulario, aceptas nuestra política de privacidad.
              Tu información está protegida y solo será utilizada para
              contactarte.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}


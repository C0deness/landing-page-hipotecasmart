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

interface CollaboratorFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CollaboratorForm({
  open,
  onOpenChange,
}: CollaboratorFormProps) {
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
      experiencia: formData.get("experiencia"),
      sector: formData.get("sector"),
      mensaje: formData.get("mensaje"),
      tipo: "Colaborador",
      fecha: new Date().toISOString(),
    };

    try {
      // Enviar a la API de Next.js que se conectará con el ERP
      const response = await fetch("/api/collaborators", {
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
          <DialogTitle>Únete Como Colaborador</DialogTitle>
          <DialogDescription>
            Completa el formulario y nos pondremos en contacto contigo para
            explicarte el programa de colaboradores.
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
              Te contactaremos en breve con toda la información.
            </p>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="colab-nombre">
                Nombre completo <span className="text-red-500">*</span>
              </Label>
              <Input
                id="colab-nombre"
                name="nombre"
                placeholder="Juan Pérez"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="colab-email">
                Email <span className="text-red-500">*</span>
              </Label>
              <Input
                id="colab-email"
                name="email"
                type="email"
                placeholder="juan@ejemplo.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="colab-telefono">
                Teléfono <span className="text-red-500">*</span>
              </Label>
              <Input
                id="colab-telefono"
                name="telefono"
                type="tel"
                placeholder="600 000 000"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="colab-sector">Sector de Actividad</Label>
              <select
                id="colab-sector"
                name="sector"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Selecciona una opción</option>
                <option value="Inmobiliario">Sector Inmobiliario</option>
                <option value="Financiero">Sector Financiero</option>
                <option value="Red de Contactos">Red de Contactos</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="colab-experiencia">
                Experiencia en el sector
              </Label>
              <Textarea
                id="colab-experiencia"
                name="experiencia"
                placeholder="Describe tu experiencia..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="colab-mensaje">Mensaje adicional</Label>
              <Textarea
                id="colab-mensaje"
                name="mensaje"
                placeholder="¿Por qué quieres ser colaborador?"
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
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}


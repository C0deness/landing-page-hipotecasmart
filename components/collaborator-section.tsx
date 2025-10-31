"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  Briefcase,
  DollarSign,
  Handshake,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "./ui/button";
import { CtaBanner } from "./cta-banner";
import { CollaboratorForm } from "./collaborator-form";
import { LeadForm } from "./lead-form";

const benefits = [
  {
    icon: DollarSign,
    title: "Comisiones Competitivas",
    description:
      "Obtén ingresos adicionales con nuestro plan de comisiones atractivo y transparente.",
  },
  {
    icon: Briefcase,
    title: "Flexibilidad Total",
    description:
      "Trabaja a tu ritmo, desde donde quieras. Compatible con tu actividad actual.",
  },
  {
    icon: TrendingUp,
    title: "Formación Continua",
    description:
      "Te proporcionamos todo el material y formación necesaria para ser exitoso.",
  },
  {
    icon: Handshake,
    title: "Soporte Integral",
    description:
      "Nuestro equipo te acompaña en cada paso y te ayuda a cerrar más operaciones.",
  },
];

export function CollaboratorSection() {
  const [isCollaboratorFormOpen, setIsCollaboratorFormOpen] = useState(false);
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

  return (
    <>
      <div id="collaborators" className="bg-primary/4">
        <div className="max-w-(--breakpoint-xl) mx-auto px-6 text-center py-24">
          <strong className="font-semibold text-muted-foreground">
            Únete a Nosotros | Programa de Colaboradores
          </strong>
          <h2 className="mt-5 max-w-4xl mx-auto text-4xl sm:text-5xl leading-[1.1] font-semibold tracking-tighter text-balance">
            ¿Quieres Ser Nuestro Colaborador? Genera Ingresos con Hipotecas
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
            Únete a nuestra red de colaboradores y ayuda a más personas a conseguir
            su hipoteca ideal mientras generas ingresos adicionales con comisiones
            competitivas.
          </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-lg border bg-muted p-1"
            >
              <div className="relative px-6 py-10 bg-card rounded-md border h-full overflow-hidden">
                <div className="relative z-1 flex flex-col items-center">
                  <benefit.icon
                    className="size-12 text-primary"
                    strokeWidth={1.75}
                  />
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-balance">{benefit.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-card border rounded-lg p-8 text-start">
            <h3 className="text-2xl font-semibold mb-4">
              ¿Qué Buscamos en Nuestros Colaboradores?
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <Users className="size-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Profesionales del sector inmobiliario, financiero o personas con
                  red de contactos
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Handshake className="size-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Capacidad para generar confianza y mantener relaciones comerciales
                </span>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="size-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Compromiso y orientación a resultados. No se requiere experiencia
                  previa en hipotecas
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex gap-4 justify-center flex-wrap">
          <Button
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => setIsCollaboratorFormOpen(true)}
          >
            Quiero Ser Colaborador <ArrowUpRightIcon />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => setIsLeadFormOpen(true)}
          >
            Solicitar Consulta Hipotecaria
          </Button>
        </div>

        <CtaBanner className="mt-24" />
      </div>
      </div>
      <CollaboratorForm
        open={isCollaboratorFormOpen}
        onOpenChange={setIsCollaboratorFormOpen}
      />
      <LeadForm open={isLeadFormOpen} onOpenChange={setIsLeadFormOpen} />
    </>
  );
}


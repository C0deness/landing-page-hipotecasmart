"use client";

import { useState } from "react";
import {
  ArrowUpRightIcon,
  Cctv,
  CpuIcon,
  HeartHandshakeIcon,
  HousePlugIcon,
} from "lucide-react";
import { Button } from "./ui/button";
import { CtaBanner } from "./cta-banner";
import { LeadForm } from "./lead-form";

const industries = [
  {
    icon: Cctv,
    title: "Hipoteca de Compra",
    description:
      "Te ayudamos a conseguir la mejor hipoteca para adquirir tu vivienda, negociando las mejores condiciones con los bancos.",
  },
  {
    icon: HousePlugIcon,
    title: "Subrogación de Hipoteca",
    description:
      "Cambia de banco manteniendo tu vivienda. Buscamos mejores condiciones y tipos de interés para reducir tus cuotas.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Hipoteca de Obra Nueva",
    description:
      "Especialistas en hipotecas para viviendas de obra nueva. Gestionamos todos los trámites de forma eficiente.",
  },
  {
    icon: CpuIcon,
    title: "Cancelación y Amortización",
    description:
      "Asesoramiento profesional para cancelar o amortizar tu hipoteca de forma inteligente y beneficiosa.",
  },
];

export function Industries() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("");

  return (
    <>
      <div id="industries" className="bg-primary/4">
        <div className="max-w-(--breakpoint-xl) mx-auto px-6 text-center py-24">
          <strong className="font-semibold text-muted-foreground">
            Nuestros Servicios Hipotecarios | Todos los Tipos de Hipoteca
          </strong>
          <h2 className="mt-5 max-w-4xl mx-auto text-4xl sm:text-5xl leading-[1.1] font-semibold tracking-tighter text-balance">
            Soluciones Hipotecarias para Cada Necesidad | Hipotecas a Medida
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Cubrimos todos los tipos de operaciones hipotecarias con profesionalidad y eficiencia.
            Desde hipotecas para primera vivienda hasta subrogaciones y amortizaciones.
          </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="rounded-lg border bg-muted p-1"
            >
              <div className="relative px-6 py-10 bg-card rounded-md border h-full overflow-hidden">
                <div className="relative z-1 flex flex-col items-center">
                  <industry.icon
                    className="size-12 text-primary"
                    strokeWidth={1.75}
                  />
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">
                    {industry.title}
                  </h3>
                  <p className="mt-3">{industry.description}</p>

                  <Button
                    className="mt-6"
                    onClick={() => {
                      setSelectedService(industry.title);
                      setIsFormOpen(true);
                    }}
                  >
                    Solicitar Consulta <ArrowUpRightIcon />
                  </Button>
                </div>

                <PatternDashedTop />
              </div>
            </div>
          ))}
        </div>

        <CtaBanner className="mt-24" />
      </div>
      </div>
      <LeadForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        serviceType={selectedService}
      />
    </>
  );
}
const PatternDashedTop = () => {
  return (
    <div
      className="absolute inset-0 -top-px -left-px z-0"
      style={{
        backgroundImage: `
        linear-gradient(to right, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px)
      `,
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0, 0 0",
        maskImage: `
        repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)
      `,
        WebkitMaskImage: `
 repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            radial-gradient(ellipse 70% 50% at 50% 0%, #000 60%, transparent 100%)
      `,
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    />
  );
};

"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { LeadForm } from "./lead-form";

export function Hero() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <div className="min-h-[calc(100svh-4rem)] py-16 max-w-(--breakpoint-xl) mx-auto text-center px-6">
        <strong className="font-semibold text-muted-foreground/90">
          Asesoramiento Profesional en Hipotecas | Expertos en Gestión Hipotecaria
        </strong>
        <h1 className="mt-5 max-w-3xl mx-auto text-4xl sm:text-5xl md:text-6xl leading-[1.1] font-semibold tracking-tighter text-balance">
          Consigue la Mejor Hipoteca de España con Asesoramiento Integral y Personalizado
        </h1>
        <div className="mt-8 max-w-3xl mx-auto text-lg text-muted-foreground text-balance">
          <p>
            Simplificamos el proceso hipotecario para ti. Te ayudamos a encontrar
            la mejor hipoteca, negociar las mejores condiciones y gestionar todos
            los trámites de forma profesional y eficiente. Comparativa gratuita de
            más de 30 entidades bancarias.
          </p>
        </div>
        <div className="mt-12 flex gap-4 justify-center flex-wrap">
          <Button
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => setIsFormOpen(true)}
          >
            Solicitar Consulta Gratuita
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => {
              document.getElementById("why-choose-us")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Saber Más
          </Button>
        </div>

      <div className="mt-20 aspect-video border rounded-lg bg-muted p-2">
        <div className="bg-background h-full w-full rounded border relative">
          <div
            className="absolute inset-0 z-0"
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
          radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)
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
          radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)
      `,
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          />
        </div>
      </div>
      </div>
      <LeadForm open={isFormOpen} onOpenChange={setIsFormOpen} />
    </>
  );
}

"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { LeadForm } from "./lead-form";

export function CtaBanner({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <div
        className={cn(
          "relative dark dark:invert bg-background rounded-lg text-foreground py-20 px-10 overflow-hidden",
          className
        )}
        {...props}
      >
        <div className="relative z-1">
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tighter max-w-3xl mx-auto leading-[1.1]">
            Consigue la Mejor Hipoteca de España con Condiciones Excepcionales
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Solicita tu consulta gratuita y sin compromiso. Nuestros expertos en
            hipotecas te ayudarán a conseguir las mejores condiciones y tipos de
            interés del mercado.
          </p>

          <Button
            className="mt-10"
            size="lg"
            onClick={() => setIsFormOpen(true)}
          >
            Solicitar Consulta Gratuita
          </Button>
        </div>

      <div
        className="absolute inset-0 -top-4 -left-px z-0"
        style={{
          backgroundImage: `
        linear-gradient(to right, oklch(from var(--foreground) l c h / 0.1) 1px, transparent 1px),
        linear-gradient(to bottom, oklch(from var(--foreground) l c h / 0.1) 1px, transparent 1px)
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
        )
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
        )
      `,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
      </div>
      <LeadForm open={isFormOpen} onOpenChange={setIsFormOpen} />
    </>
  );
}

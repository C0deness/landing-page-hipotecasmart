import { cn } from "@/lib/utils";
import {
  CircleDollarSign,
  Clock,
  LucideIcon,
  Package,
  PackageX,
  Plane,
  ShieldPlus,
  Users,
  Waypoints,
} from "lucide-react";

type FrequentlyAskedQuestion = {
  question: string;
  answer: string;
  icon: LucideIcon;
};

const faqs: FrequentlyAskedQuestion[] = [
  {
    question: "¿Cuánto cuesta el servicio de asesoramiento?",
    answer:
      "Ofrecemos una consulta inicial completamente gratuita. Solo pagas cuando conseguimos tu hipoteca con condiciones favorables. Nuestros honorarios son transparentes y se comunican de antemano.",
    icon: CircleDollarSign,
  },
  {
    question: "¿Cuánto tarda el proceso de obtener una hipoteca?",
    answer:
      "El tiempo promedio varía entre 3-6 semanas desde que se presenta la solicitud hasta la firma. Nos encargamos de agilizar todos los trámites para que sea lo más rápido posible.",
    icon: Clock,
  },
  {
    question: "¿Trabajáis con todas las entidades bancarias?",
    answer:
      "Sí, trabajamos con las principales entidades financieras del mercado español. Esto nos permite comparar múltiples ofertas y encontrar las mejores condiciones para ti.",
    icon: Package,
  },
  {
    question: "¿Qué documentación necesito para iniciar el proceso?",
    answer:
      "Te proporcionaremos una lista completa de documentos necesarios tras la consulta inicial. Generalmente incluye nóminas, declaración de la renta, vida laboral y documentos de la vivienda.",
    icon: Waypoints,
  },
  {
    question: "¿Podéis ayudarme si tengo historial crediticio complicado?",
    answer:
      "Sí, tenemos experiencia trabajando con diferentes perfiles crediticios. Buscamos las mejores opciones disponibles para tu situación específica.",
    icon: ShieldPlus,
  },
  {
    question: "¿Qué diferencia hay entre gestionar yo mismo y usar vuestro servicio?",
    answer:
      "Nosotros nos encargamos de toda la gestión, comparativa de ofertas, negociación con bancos y trámites. Tú te ahorras tiempo, preocupaciones y normalmente obtienes mejores condiciones gracias a nuestra experiencia y relaciones con las entidades.",
    icon: Users,
  },
  {
    question: "¿Es seguro confiaros mis documentos personales?",
    answer:
      "Absolutamente. Cumplimos con toda la normativa de protección de datos (RGPD) y mantenemos la máxima confidencialidad y seguridad en el tratamiento de tu información.",
    icon: ShieldPlus,
  },
  {
    question: "¿Ofrecéis soporte después de conseguir la hipoteca?",
    answer:
      "Sí, te ayudamos durante todo el proceso, incluso después de la firma. También ofrecemos servicios de seguimiento y asesoramiento para subrogaciones, amortizaciones y otras gestiones.",
    icon: Users,
  },
];

export function FAQ() {
  return (
    <div id="faq" className="bg-muted">
      <div className="max-w-(--breakpoint-xl) mx-auto px-6 text-center py-24">
        <strong className="font-semibold text-muted-foreground">
          Preguntas Frecuentes | FAQ Hipotecas
        </strong>
        <h2 className="mt-5 max-w-4xl mx-auto text-4xl sm:text-5xl leading-[1.1] font-semibold tracking-tighter text-balance">
          Preguntas Frecuentes sobre Hipotecas | Respuestas de Expertos
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Resolvemos las dudas más comunes sobre nuestros servicios hipotecarios,
          tipos de interés, documentación necesaria y proceso de obtención de hipoteca.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                "relative p-6 border bg-card -ms-px -mt-px text-start overflow-hidden",
                "first:rounded-t-lg md:first:rounded-tr-none md:nth-[2]:rounded-tr-lg md:nth-last-[2]:rounded-bl-lg last:rounded-b-lg md:last:rounded-bl-none"
              )}
            >
              <div
                className="absolute inset-0 -ms-px -mt-0.5 z-0"
                style={{
                  backgroundImage: `
        linear-gradient(to right, oklch(from var(--card-foreground) l c h / 0.07) 1px, transparent 1px),
        linear-gradient(to bottom, oklch(from var(--card-foreground) l c h / 0.07) 1px, transparent 1px)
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
            radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)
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
            radial-gradient(ellipse 80% 80% at 100% 0%, #000 50%, transparent 90%)
      `,
                  maskComposite: "intersect",
                  WebkitMaskComposite: "source-in",
                }}
              />

              <div className="isolate">
                <div className="flex items-center gap-2 text-lg font-medium">
                  <faq.icon className="text-primary mr-2.5 size-5 shrink-0" />
                  {faq.question}
                </div>
                <div className="mt-2 pl-10 text-base text-start text-foreground/80">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

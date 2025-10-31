const testimonials = [
  {
    name: "María González",
    role: "Compradora de Vivienda",
    avatar: "https://mockmind-api.uifaces.co/content/human/97.jpg",
    testimonial:
      "Gracias a Hipoteca Smart conseguí una hipoteca con un tipo de interés mucho mejor del que me ofrecían. El proceso fue muy sencillo y me ayudaron en todo momento.",
  },
  {
    name: "Carlos Rodríguez",
    role: "Primera Vivienda",
    avatar: "https://mockmind-api.uifaces.co/content/human/80.jpg",
    testimonial:
      "Estaba perdido con toda la documentación y trámites. Hipoteca Smart se encargó de todo y pude centrarme en encontrar mi casa. La gestión fue impecable y ahorré mucho tiempo y dinero.",
  },
  {
    name: "Ana Martínez",
    role: "Subrogación de Hipoteca",
    avatar: "https://mockmind-api.uifaces.co/content/human/113.jpg",
    testimonial:
      "Quería cambiar de banco para mejorar las condiciones. Con su ayuda conseguí reducir la cuota mensual significativamente. El asesoramiento fue profesional y siempre estuvieron disponibles.",
  },
  {
    name: "David López",
    role: "Hipoteca Obra Nueva",
    avatar: "https://mockmind-api.uifaces.co/content/human/90.jpg",
    testimonial: "Excelente servicio. Todo muy claro, rápido y sin complicaciones. Los recomiendo 100%.",
  },
  {
    name: "Laura Sánchez",
    role: "Primera Hipoteca",
    avatar: "https://mockmind-api.uifaces.co/content/human/116.jpg",
    testimonial: "La mejor decisión fue contratar sus servicios. Me ahorraron mucho dinero y preocupaciones. Muy recomendable.",
  },
  {
    name: "Javier Fernández",
    role: "Comprador de Vivienda",
    avatar: "https://mockmind-api.uifaces.co/content/human/112.jpg",
    testimonial:
      "He usado otros servicios de asesoría hipotecaria antes, pero Hipoteca Smart es diferente. Su atención personalizada y la rapidez en las gestiones superaron todas mis expectativas. Profesionales de verdad.",
  },
];

export function Testimonials() {
  return (
    <div className="mx-auto max-w-(--breakpoint-xl) px-6 py-12 sm:py-24">
      <strong className="font-semibold text-muted-foreground text-center block mb-4">
        Testimonios | Opiniones de Clientes
      </strong>
      <h2 className="text-center text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Opiniones Reales de Clientes | Testimonios de Hipotecas Gestionadas
      </h2>
      <p className="text-muted-foreground mt-2 text-center text-lg tracking-normal text-balance sm:mt-4 sm:text-2xl">
        Más de 5.000 clientes satisfechos avalan nuestro servicio de asesoramiento
        hipotecario en España
      </p>

      <div className="mx-auto mt-16 max-w-5xl columns-1 gap-6 sm:columns-2 lg:columns-3">
        {testimonials.map(({ name, avatar, role, testimonial }, index) => (
          <div
            key={index}
            className="bg-muted mb-6 break-inside-avoid rounded-lg border p-1.5"
          >
            <div className="from-muted/50 to-background via-background dark:bg-background dark:border-muted-foreground/30 relative flex flex-col rounded-md border bg-gradient-to-bl px-5 pt-10 pb-3">
              {/* Quote */}
              <span className="text-muted-foreground absolute top-5 left-3 font-mono text-7xl">
                &#8220;
              </span>

              <p className="grow py-6 text-lg font-medium">{testimonial}</p>
              <div className="mt-2 flex items-center gap-3 py-3.5 sm:mt-4">
                <img
                  src={avatar}
                  alt=""
                  className="ring-border ring-offset-background h-12 w-12 rounded-full ring-2 ring-offset-[2px]"
                />
                <div className="flex flex-col">
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm">{role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

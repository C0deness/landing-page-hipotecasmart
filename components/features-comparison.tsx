import { CheckIcon, XIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface Feature {
  title: string;
  value: {
    hipotecaSmart: boolean | string;
    gestionPropia: boolean | string;
    otrasAsesorias: boolean | string;
  };
}

const features: Feature[] = [
  {
    title: "Asesoramiento Personalizado",
    value: {
      hipotecaSmart: true,
      gestionPropia: false,
      otrasAsesorias: true,
    },
  },
  {
    title: "Comparativa de Múltiples Entidades",
    value: {
      hipotecaSmart: true,
      gestionPropia: false,
      otrasAsesorias: false,
    },
  },
  {
    title: "Gestión Integral de Trámites",
    value: {
      hipotecaSmart: true,
      gestionPropia: false,
      otrasAsesorias: false,
    },
  },
  {
    title: "Negociación de Condiciones",
    value: {
      hipotecaSmart: true,
      gestionPropia: false,
      otrasAsesorias: true,
    },
  },
  {
    title: "Sin Costos Ocultos",
    value: {
      hipotecaSmart: true,
      gestionPropia: true,
      otrasAsesorias: false,
    },
  },
  {
    title: "Atención Durante Todo el Proceso",
    value: {
      hipotecaSmart: true,
      gestionPropia: false,
      otrasAsesorias: false,
    },
  },
  {
    title: "Seguridad en Documentación",
    value: {
      hipotecaSmart: true,
      gestionPropia: true,
      otrasAsesorias: true,
    },
  },
  {
    title: "Rapidez en Tramitación",
    value: {
      hipotecaSmart: true,
      gestionPropia: false,
      otrasAsesorias: false,
    },
  },
  {
    title: "Consulta Gratuita Inicial",
    value: {
      hipotecaSmart: true,
      gestionPropia: true,
      otrasAsesorias: false,
    },
  },
  {
    title: "Tiempo Promedio de Respuesta",
    value: {
      hipotecaSmart: "24-48 horas",
      gestionPropia: "1-2 semanas",
      otrasAsesorias: "3-5 días",
    },
  },
];

export function FeaturesComparison() {
  return (
    <div
      id="features"
      className="max-w-(--breakpoint-xl) mx-auto px-6 text-center py-24"
    >
      <strong className="font-semibold text-muted-foreground">
        Comparativa | Nuestros Servicios Hipotecarios
      </strong>
      <h2 className="mt-5 max-w-4xl mx-auto text-4xl sm:text-5xl leading-[1.1] font-semibold tracking-tighter text-balance">
        Compara y Descubre la Diferencia | Hipoteca Smart vs Gestión Propia vs Otras Asesorías
      </h2>
      <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
        Ofrecemos un servicio integral que supera las expectativas y simplifica
        todo el proceso hipotecario para ti. Comparativa transparente de servicios,
        tiempos de respuesta y características exclusivas.
      </p>

      <div className="mt-16 border p-2 bg-muted border-dashed rounded-lg">
        <Table className="bg-background rounded-md overflow-hidden">
          <TableHeader>
            <TableRow className="[&>th]:py-5 [&>th]:border [&>th]:border-dashed border-dashed text-xl [&>th]:text-center [&>th]:bg-muted/30">
              <TableHead className="w-32 bg-[image:repeating-linear-gradient(315deg,_var(--muted)_0,_var(--muted)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed"></TableHead>
              <TableHead>Hipoteca Smart</TableHead>
              <TableHead>Gestión Propia</TableHead>
              <TableHead>Otras Asesorías</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {features.map((feature) => (
              <TableRow
                key={feature.title}
                className="[&>td]:py-5 [&>td]:border [&>td]:border-dashed text-lg border-dashed"
              >
                <TableCell className="text-start px-10 font-medium bg-muted/30">
                  {feature.title}
                </TableCell>
                <ValueCell value={feature.value.hipotecaSmart} />
                <ValueCell value={feature.value.gestionPropia} />
                <ValueCell value={feature.value.otrasAsesorias} />
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

const ValueCell = ({ value }: { value: boolean | string }) => {
  if (typeof value === "string") {
    return <TableCell>{value}</TableCell>;
  }

  return (
    <TableCell className="text-center">
      {value ? (
        <CheckIcon className="text-green-600 mx-auto" />
      ) : (
        <XIcon className="text-red-600 mx-auto" />
      )}
    </TableCell>
  );
};

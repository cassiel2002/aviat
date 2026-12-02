import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactBlock from "@/components/ContactBlock";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { WhatsappIcon } from "@/components/icons";
import { CONFIG, ESTUDIOS_IMAGEN, getArea, whatsappUrl } from "@/lib/config";
import { reveal } from "@/lib/reveal";

const area = getArea("diagnostico-por-imagen");

export const metadata: Metadata = {
  title: `${area.titulo} | ${CONFIG.nombre}`,
  description: `${area.descripcion} ${area.horario}.`,
};

export default function DiagnosticoPage() {
  return (
    <>
      <PageHeader
        seccion={area.publico}
        titulo={area.titulo}
        descripcion={area.descripcion}
        horario={area.horario}
      />

      <section aria-labelledby="estudios-titulo" className="py-[clamp(48px,7vw,88px)]">
        <div className="mx-auto w-[min(1200px,100%-32px)]">
          <h2
            id="estudios-titulo"
            className="font-heading text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold text-verde"
            {...reveal()}
          >
            Estudios disponibles
          </h2>
          <ul className="mt-8 border-t border-line">
            {ESTUDIOS_IMAGEN.map((estudio, i) => (
              <li
                key={estudio}
                className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-6"
                {...reveal(i * 80)}
              >
                <span className="font-heading text-[clamp(1.4rem,2.6vw,1.9rem)] font-semibold text-forest">
                  {estudio}
                </span>
                <Button
                  href={whatsappUrl(`Hola, quiero consultar por ${estudio.toLowerCase()} en Aviat.`)}
                  variant="outline"
                >
                  <WhatsappIcon size={18} />
                  Consultar por WhatsApp
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBlock />
      <CtaBand />
    </>
  );
}

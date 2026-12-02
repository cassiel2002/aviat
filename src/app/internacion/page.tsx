import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import InstalacionesAccordion from "@/components/InstalacionesAccordion";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { WhatsappIcon } from "@/components/icons";
import { CONFIG, GALERIA, getArea, whatsappUrl } from "@/lib/config";
import { reveal } from "@/lib/reveal";

const area = getArea("internacion");

export const metadata: Metadata = {
  title: `${area.titulo} | ${CONFIG.nombre}`,
  description: area.descripcion,
};

export default function InternacionPage() {
  return (
    <>
      <PageHeader
        seccion={area.publico}
        titulo={area.titulo}
        descripcion={area.descripcion}
        horario={area.horario}
        foto={area.foto}
        acciones={
          <Button href={whatsappUrl("Hola, quiero consultar por internación en Aviat.")}>
            <WhatsappIcon size={19} />
            Consultar por WhatsApp
          </Button>
        }
      />

      <section aria-labelledby="espacios-titulo" className="py-[clamp(56px,8vw,104px)]">
        <div className="mx-auto w-[min(1200px,100%-32px)]">
          <div className="mb-12 max-w-[640px]" {...reveal()}>
            <h2
              id="espacios-titulo"
              className="font-heading text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold text-verde"
            >
              Un lugar pensado para tu tranquilidad
            </h2>
            <p className="mt-4 text-[1.075rem] text-muted">
              Conocé nuestros espacios: habitaciones, circulaciones y accesos diseñados con
              elegancia y naturaleza.
            </p>
          </div>
          <div {...reveal(80)}>
            <InstalacionesAccordion items={GALERIA} />
          </div>
        </div>
      </section>

      <CtaBand titulo="Consultas para pacientes y familiares" />
    </>
  );
}

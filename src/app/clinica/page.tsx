import type { Metadata } from "next";
import { Navigation } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactBlock from "@/components/ContactBlock";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { WhatsappIcon } from "@/components/icons";
import { CONFIG, getArea, mapsUrl, whatsappUrl } from "@/lib/config";

const area = getArea("clinica");

export const metadata: Metadata = {
  title: `${area.titulo}: recepción | ${CONFIG.nombre}`,
  description: area.descripcion,
};

export default function ClinicaPage() {
  return (
    <>
      <PageHeader
        seccion={area.publico}
        titulo={area.titulo}
        descripcion={area.descripcion}
        horario={area.horario}
        foto={area.foto}
        acciones={
          <>
            <Button href={whatsappUrl("Hola, quiero hacer una consulta a recepción de Aviat.")}>
              <WhatsappIcon size={19} />
              Escribinos por WhatsApp
            </Button>
            <Button href={mapsUrl} variant="outline" trailing={<Navigation size={16} />}>
              Cómo llegar
            </Button>
          </>
        }
      />
      <ContactBlock />
      <CtaBand />
    </>
  );
}

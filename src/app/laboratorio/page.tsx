import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactBlock from "@/components/ContactBlock";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { WhatsappIcon } from "@/components/icons";
import { CONFIG, getArea, whatsappUrl } from "@/lib/config";

const area = getArea("laboratorio");

export const metadata: Metadata = {
  title: `${area.titulo} | ${CONFIG.nombre}`,
  description: `${area.descripcion} ${area.horario}.`,
};

export default function LaboratorioPage() {
  return (
    <>
      <PageHeader
        seccion={area.publico}
        titulo={area.titulo}
        descripcion={area.descripcion}
        horario={area.horario}
        acciones={
          <Button href={whatsappUrl("Hola, quiero consultar por el laboratorio de Aviat.")}>
            <WhatsappIcon size={19} />
            Consultar por WhatsApp
          </Button>
        }
      />
      <ContactBlock />
      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Especialidades from "@/components/Especialidades";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { WhatsappIcon } from "@/components/icons";
import { CONFIG, getArea, whatsappUrl } from "@/lib/config";

const area = getArea("consultorios-externos");

export const metadata: Metadata = {
  title: `${area.titulo} | ${CONFIG.nombre}`,
  description: area.descripcion,
};

export default function ConsultoriosPage() {
  return (
    <>
      <PageHeader
        seccion={area.publico}
        titulo={area.titulo}
        descripcion={area.descripcion}
        horario={area.horario}
        foto={area.foto}
        acciones={
          <Button href={whatsappUrl("Hola, quiero sacar un turno en consultorios externos de Aviat.")}>
            <WhatsappIcon size={19} />
            Sacar turno por WhatsApp
          </Button>
        }
      />
      <Especialidades />
      <CtaBand />
    </>
  );
}

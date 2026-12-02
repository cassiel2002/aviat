import type { Metadata } from "next";
import { Navigation } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactBlock from "@/components/ContactBlock";
import Button from "@/components/Button";
import { WhatsappIcon } from "@/components/icons";
import { CONFIG, mapsUrl, whatsappUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: `Ubicación | ${CONFIG.nombre}`,
  description: `Encontrá ${CONFIG.nombre} en ${CONFIG.direccion}, ${CONFIG.ciudad}.`,
};

export default function UbicacionPage() {
  return (
    <>
      <PageHeader
        seccion="Ubicación"
        titulo={CONFIG.direccion}
        descripcion={`Estamos en pleno centro de ${CONFIG.ciudad.split(",")[0]}. ${CONFIG.horarioGeneral}.`}
        acciones={
          <>
            <Button href={mapsUrl} trailing={<Navigation size={16} />}>
              Abrir en Google Maps
            </Button>
            <Button href={whatsappUrl()} variant="outline">
              <WhatsappIcon size={18} />
              Escribinos por WhatsApp
            </Button>
          </>
        }
      />
      <ContactBlock />
    </>
  );
}

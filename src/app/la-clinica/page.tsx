import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import InstalacionesAccordion from "@/components/InstalacionesAccordion";
import Equipo from "@/components/Equipo";
import CtaBand from "@/components/CtaBand";
import { CONFIG, GALERIA, IMG, cld } from "@/lib/config";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  title: `La clínica | ${CONFIG.nombre}`,
  description: `Conocé ${CONFIG.nombre}: ${CONFIG.subtitulo} en ${CONFIG.direccion}, ${CONFIG.ciudad}.`,
};

const datos = [
  { k: "Centro quirúrgico", v: "Cirugía ambulatoria e internación" },
  { k: "Multiespecialidad", v: "Consultorios externos y diagnóstico" },
  { k: `Desde ${CONFIG.desde}`, v: "En el corazón de La Rioja" },
];

export default function LaClinicaPage() {
  return (
    <>
      <PageHeader
        seccion="Sobre nosotros"
        titulo={CONFIG.lema}
        descripcion={`${CONFIG.nombre} es un centro quirúrgico y de medicina ambulatoria ubicado en ${CONFIG.direccion}, ${CONFIG.ciudad}. Desde ${CONFIG.desde} combinamos atención profesional con espacios diseñados para que cada paciente se sienta en calma, desde la consulta hasta la recuperación.`}
        foto={{ src: IMG.fachada, alt: "Frente del Centro Quirúrgico y de Medicina Ambulatoria Aviat" }}
      />

      <section aria-label="Aviat en datos" className="pb-[clamp(24px,4vw,48px)]">
        <dl className="mx-auto grid w-[min(1200px,100%-32px)] grid-cols-1 border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-line">
          {datos.map((d, i) => (
            <div
              key={d.k}
              className="border-b border-line py-7 last:border-b-0 sm:border-b-0 sm:px-8 sm:first:pl-0"
              {...reveal(i * 80)}
            >
              <dt className="font-heading text-[1.35rem] font-bold text-forest">{d.k}</dt>
              <dd className="mt-1 text-muted">{d.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="instalaciones"
        aria-labelledby="instalaciones-titulo"
        className="py-[clamp(56px,8vw,104px)]"
      >
        <div className="mx-auto w-[min(1200px,100%-32px)]">
          <div className="mb-12 max-w-[640px]" {...reveal()}>
            <h2
              id="instalaciones-titulo"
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
          <div
            className="mt-14 aspect-[21/9] overflow-hidden rounded-[var(--radius-media)] bg-mist max-md:aspect-[4/3]"
            {...reveal(0, "image")}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cld(IMG.pasillo, 1800)}
              alt="Pasillo de consultorios de Aviat"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <Equipo />
      <CtaBand />
    </>
  );
}

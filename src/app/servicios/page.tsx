import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import Button from "@/components/Button";
import { AREAS_ATENCION, CONFIG, ESPECIALIDADES, SERVICIOS } from "@/lib/config";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  title: `Servicios | ${CONFIG.nombre}`,
  description: `Servicios de ${CONFIG.nombre}: ${SERVICIOS.map((s) => s.titulo).join(", ")}.`,
};

export default function ServiciosPage() {
  return (
    <>
      <PageHeader
        seccion="Servicios"
        titulo={`Qué hacemos en ${CONFIG.nombre}`}
        descripcion="Centro quirúrgico y de medicina ambulatoria: cirugía, internación, traumatología y diagnóstico, en un mismo lugar."
      />

      {/* Pilares: lista editorial a dos columnas, separada por líneas. */}
      <section aria-label="Servicios principales" className="pb-[clamp(56px,8vw,104px)]">
        <ul className="mx-auto grid w-[min(1200px,100%-32px)] grid-cols-1 border-t border-line md:grid-cols-2 md:gap-x-16">
          {SERVICIOS.map((s, i) => (
            <li key={s.titulo} className="border-b border-line py-8" {...reveal((i % 2) * 80)}>
              <h2 className="font-heading text-[clamp(1.4rem,2.4vw,1.75rem)] font-semibold text-forest">
                {s.titulo}
              </h2>
              <p className="mt-3 max-w-[52ch] text-muted">{s.descripcion}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="areas-atencion" className="bg-mist py-[clamp(56px,8vw,104px)]">
        <div className="mx-auto w-[min(1200px,100%-32px)]">
          <h2
            id="areas-atencion"
            className="max-w-[20ch] font-heading text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold text-verde"
            {...reveal()}
          >
            Especialidades quirúrgicas y de diagnóstico
          </h2>

          <div className="mt-12 grid gap-0">
            {AREAS_ATENCION.map((a) => (
              <article
                key={a.titulo}
                className="grid gap-6 border-t border-forest/15 py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
                {...reveal()}
              >
                <div>
                  <h3 className="font-heading text-[1.6rem] font-semibold text-forest">{a.titulo}</h3>
                  <p className="mt-2 max-w-[40ch] text-muted">{a.descripcion}</p>
                </div>
                <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                  {a.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-b border-forest/10 py-3 text-[1rem] font-medium text-ink"
                    >
                      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-verde" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="especialidades-medicas" className="py-[clamp(56px,8vw,104px)]">
        <div className="mx-auto grid w-[min(1200px,100%-32px)] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div {...reveal()}>
            <h2
              id="especialidades-medicas"
              className="font-heading text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold text-verde"
            >
              Especialidades médicas
            </h2>
            <p className="mt-4 max-w-[44ch] text-[1.075rem] text-muted">
              Contamos con atención en consultorios externos de diversas especialidades.
              Consultá disponibilidad y horarios al momento de pedir tu turno.
            </p>
            <div className="mt-8">
              <Button href="/consultorios-externos/" trailing={<ArrowRight size={17} />}>
                Ver consultorios externos
              </Button>
            </div>
          </div>
          <ul className="flex flex-wrap content-start gap-2.5" {...reveal(100)}>
            {ESPECIALIDADES.map((e) => (
              <li
                key={e}
                className="rounded-full border border-line bg-white px-4 py-2 text-[0.95rem] font-medium text-forest"
              >
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

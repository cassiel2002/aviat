import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import AreasIndex from "@/components/AreasIndex";
import GaleriaCarrusel from "@/components/GaleriaCarrusel";
import CtaBand from "@/components/CtaBand";
import { reveal } from "@/lib/reveal";

/** Inicio: hero, índice de áreas, espacios de la clínica y cierre con turno. */
export default function Home() {
  return (
    <>
      <Hero />
      <AreasIndex />

      <section aria-labelledby="espacios-titulo" className="bg-mist py-[clamp(64px,9vw,120px)]">
        <div className="mx-auto w-[min(1200px,100%-32px)]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6" {...reveal()}>
            <div className="max-w-[640px]">
              <h2
                id="espacios-titulo"
                className="font-heading text-[clamp(2rem,4.2vw,3rem)] font-bold text-verde"
              >
                Un lugar pensado para tu tranquilidad
              </h2>
              <p className="mt-4 text-[1.075rem] text-muted">
                Conocé nuestros espacios: habitaciones, circulaciones y accesos diseñados
                con elegancia y naturaleza.
              </p>
            </div>
            <Link
              href="/la-clinica/"
              className="group inline-flex items-center gap-2 font-semibold text-forest underline decoration-forest/25 transition-[text-decoration-color] duration-150 hover:decoration-forest"
            >
              Conocé la clínica
              <ArrowRight
                size={17}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div {...reveal(100)}>
            <GaleriaCarrusel />
          </div>
        </div>
      </section>

      <div className="pt-[clamp(48px,7vw,96px)]">
        <CtaBand />
      </div>
    </>
  );
}

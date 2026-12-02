import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Clock } from "lucide-react";
import { cld } from "@/lib/config";

interface PageHeaderProps {
  /** Para quién es la página (ej. "Pacientes internados"). Va en la miga de pan. */
  seccion: string;
  titulo: string;
  descripcion: string;
  horario?: string;
  foto?: { src: string; alt: string };
  acciones?: ReactNode;
}

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Encabezado común de las páginas interiores: miga de pan, título, descripción,
 * horario y acciones. Con foto, se arma a dos columnas; sin foto, a una.
 */
export default function PageHeader({
  seccion,
  titulo,
  descripcion,
  horario,
  foto,
  acciones,
}: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-b from-mist/70 to-bone pt-[clamp(28px,5vw,56px)] pb-[clamp(40px,6vw,72px)]">
      <div
        className={
          "mx-auto grid w-[min(1200px,100%-32px)] grid-cols-1 items-end gap-x-16 gap-y-10 " +
          (foto ? "lg:grid-cols-[1.1fr_0.9fr]" : "")
        }
      >
        <div className="max-w-[720px]">
          <nav aria-label="Miga de pan" className="fade-in text-sm" style={delay(0)}>
            <ol className="flex flex-wrap items-center gap-1.5 text-muted">
              <li>
                <Link href="/" className="transition-colors duration-150 hover:text-forest">
                  Inicio
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight size={14} />
              </li>
              <li className="font-semibold text-leaf-d">{seccion}</li>
            </ol>
          </nav>

          <h1
            className="fade-in mt-5 font-heading text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.03em] text-verde"
            style={delay(80)}
          >
            {titulo}
          </h1>
          <p
            className="fade-in mt-5 max-w-[52ch] text-[1.125rem] leading-relaxed text-muted"
            style={delay(160)}
          >
            {descripcion}
          </p>

          {horario && (
            <p
              className="fade-in tabular mt-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2 text-[0.95rem] font-semibold text-forest"
              style={delay(220)}
            >
              <Clock size={17} className="text-leaf-d" aria-hidden />
              {horario}
            </p>
          )}

          {acciones && (
            <div className="fade-in mt-8 flex flex-wrap gap-3" style={delay(280)}>
              {acciones}
            </div>
          )}
        </div>

        {foto && (
          <div
            className="fade-in-soft aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] bg-mist shadow-[0_30px_60px_-36px_rgba(27,67,96,0.55)]"
            style={delay(120)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cld(foto.src, 1200)}
              alt={foto.alt}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}

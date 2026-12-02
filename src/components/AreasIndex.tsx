"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Clock } from "lucide-react";
import { AREAS, cld, type Area } from "@/lib/config";
import { reveal } from "@/lib/reveal";

/** Panel de vista previa para áreas sin foto: el horario es el dato que importa. */
function TypePanel({ area }: { area: Area }) {
  const [label, hours] = area.horario.includes(":")
    ? area.horario.split(/,\s(?=\d)/)
    : [area.horario, ""];
  return (
    <div className="flex h-full flex-col justify-end bg-forest p-10 text-white">
      <p className="font-heading text-[2.4rem] leading-tight font-bold tracking-tight">
        {area.titulo}
      </p>
      <p className="mt-3 max-w-[30ch] text-white/80">{area.descripcion}</p>
      <div className="mt-8 border-t border-white/20 pt-6">
        <p className="text-sm text-white/70">{label}</p>
        <p className="tabular mt-1 font-heading text-2xl font-semibold text-leaf">{hours}</p>
      </div>
    </div>
  );
}

/**
 * Índice de áreas del inicio. En escritorio, una vista previa a la izquierda
 * cambia con un fundido según el área que se señala o enfoca; en móvil queda
 * una lista limpia. Cada fila lleva a la página del área.
 */
export default function AreasIndex() {
  const [active, setActive] = useState(0);
  // Al recorrer la lista rápido con el mouse no se cambia la foto en cada fila:
  // solo cuando el puntero se detiene ~120 ms sobre una.
  const hoverTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);
  const preview = (i: number, wait: number) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActive(i), wait);
  };

  return (
    <section
      aria-labelledby="areas-titulo"
      className="py-[clamp(64px,9vw,120px)]"
    >
      <div className="mx-auto w-[min(1200px,100%-32px)]">
        <div className="mb-12 max-w-[640px]" {...reveal()}>
          <h2
            id="areas-titulo"
            className="font-heading text-[clamp(2rem,4.2vw,3rem)] font-bold text-verde"
          >
            Áreas de la clínica
          </h2>
          <p className="mt-4 text-[1.075rem] text-muted">
            Cada área tiene su propia página con información y contacto.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Vista previa (solo escritorio) */}
          <div className="relative hidden lg:block" aria-hidden>
            <div
              className="sticky top-[112px] aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-mist shadow-[0_30px_60px_-40px_rgba(27,67,96,0.6)]"
              {...reveal(0, "image")}
            >
              {AREAS.map((area, i) => (
                <div
                  key={area.slug}
                  className={clsx(
                    "absolute inset-0 transition-[opacity,transform] duration-[800ms] ease-[var(--ease-in-out)]",
                    i === active ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                  )}
                >
                  {area.foto ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cld(area.foto.src, 900)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <TypePanel area={area} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Lista */}
          <ul className="border-t border-line">
            {AREAS.map((area, i) => (
              <li key={area.slug} className="border-b border-line" {...reveal(i * 60)}>
                <Link
                  href={area.href}
                  onPointerEnter={() => preview(i, 120)}
                  onFocus={() => preview(i, 0)}
                  className="group relative -mx-4 flex items-start gap-6 rounded-2xl px-4 py-7 transition-colors duration-[400ms] ease-[var(--ease-out)] hover:bg-mist focus-visible:bg-mist sm:py-8"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-heading text-[clamp(1.5rem,2.6vw,2rem)] font-semibold text-forest">
                        {area.titulo}
                      </h3>
                      <span className="text-sm font-semibold text-leaf-d">{area.publico}</span>
                    </div>
                    <p className="mt-2 max-w-[52ch] text-muted">{area.descripcion}</p>
                    <p className="tabular mt-3 flex items-center gap-2 text-[0.925rem] font-medium text-ink">
                      <Clock size={16} className="shrink-0 text-leaf-d" aria-hidden />
                      {area.horario}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-line text-forest transition-[transform,background-color,border-color,color] duration-[400ms] ease-[var(--ease-out)] group-hover:translate-x-1 group-hover:border-forest group-hover:bg-forest group-hover:text-white"
                  >
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

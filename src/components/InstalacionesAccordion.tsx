"use client";

import { useState } from "react";
import clsx from "clsx";
import { Plus } from "lucide-react";
import { cld, type GaleriaItem } from "@/lib/config";

/**
 * Acordeón de espacios. En escritorio la foto del ítem abierto se ve a la
 * derecha y cambia con un fundido; en móvil la foto aparece dentro del ítem.
 * La apertura usa grid-template-rows (0fr → 1fr) para animar la altura real
 * del contenido sin medirlo con JS.
 */
export default function InstalacionesAccordion({ items }: { items: GaleriaItem[] }) {
  const [active, setActive] = useState(0);
  const shown = active >= 0 ? active : 0;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <ul className="border-t border-line">
        {items.map((item, i) => {
          const isOpen = active === i;
          const panelId = `espacio-${i}`;
          return (
            <li key={item.titulo} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  onClick={() => setActive(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span
                    className={clsx(
                      "font-heading text-[clamp(1.15rem,2.2vw,1.5rem)] font-semibold tracking-tight transition-colors duration-300",
                      isOpen ? "text-forest" : "text-ink/75 group-hover:text-forest"
                    )}
                  >
                    {item.titulo}
                  </span>
                  <span
                    aria-hidden
                    className={clsx(
                      "grid size-9 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-[400ms] ease-[var(--ease-in-out)]",
                      isOpen ? "rotate-45 bg-forest text-white" : "bg-mist text-forest"
                    )}
                  >
                    <Plus size={18} strokeWidth={2.25} />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                className={clsx(
                  "grid transition-[grid-template-rows,opacity] ease-[var(--ease-in-out)]",
                  isOpen
                    ? "grid-rows-[1fr] opacity-100 [transition-duration:520ms,420ms] [transition-delay:0ms,120ms]"
                    : "grid-rows-[0fr] opacity-0 [transition-duration:420ms,200ms]"
                )}
              >
                <div className="overflow-hidden" inert={!isOpen}>
                  <p className="pr-12 pb-5 text-muted">{item.texto}</p>
                  <div className="mb-6 aspect-[16/10] overflow-hidden rounded-2xl bg-mist lg:hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cld(item.src, 800)}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div
        aria-hidden
        className="relative hidden aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] bg-mist shadow-[0_30px_60px_-40px_rgba(27,67,96,0.6)] lg:block"
      >
        {items.map((item, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={item.titulo}
            src={cld(item.src, 1100)}
            alt=""
            loading="lazy"
            className={clsx(
              "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[800ms] ease-[var(--ease-in-out)]",
              i === shown ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
            )}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/70 to-transparent p-6 pt-16">
          <span className="font-heading text-xl font-semibold text-white">
            {items[shown].titulo}
          </span>
        </div>
      </div>
    </div>
  );
}

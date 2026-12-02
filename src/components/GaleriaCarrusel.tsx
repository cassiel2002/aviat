"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GALERIA, cld } from "@/lib/config";

/**
 * Carrusel horizontal de los espacios de la clínica. Usa el scroll nativo con
 * scroll-snap (arrastre y gesto táctil funcionan solos); las flechas avanzan
 * de a una foto y se deshabilitan en los extremos.
 */
export default function GaleriaCarrusel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: "smooth" });
  };

  const arrow =
    "grid size-11 place-items-center rounded-full border border-line bg-white text-forest transition-[transform,background-color,border-color,opacity] duration-150 hover:border-forest active:scale-[0.94] disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <div className="mb-6 hidden justify-end gap-2 md:flex">
        <button type="button" className={arrow} onClick={() => move(-1)} disabled={edge.start} aria-label="Foto anterior">
          <ChevronLeft size={20} aria-hidden />
        </button>
        <button type="button" className={arrow} onClick={() => move(1)} disabled={edge.end} aria-label="Foto siguiente">
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>

      <ul
        ref={trackRef}
        onScroll={update}
        aria-label="Espacios de la clínica"
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {GALERIA.map((item) => (
          <li key={item.titulo} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
            <figure className="m-0">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cld(item.src, 800)}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4">
                <span className="block font-heading text-lg font-semibold text-forest">
                  {item.titulo}
                </span>
                <span className="mt-1 block text-[0.95rem] text-muted">{item.texto}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

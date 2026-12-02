"use client";

import { useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ESPECIALIDADES, whatsappUrl } from "@/lib/config";
import { reveal } from "@/lib/reveal";
import Button from "./Button";
import { WhatsappIcon } from "./icons";

/** Ignora mayúsculas y tildes: "cardio" encuentra "Cardiología", "cirugia" encuentra "Cirugía". */
const normalizar = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const mensajeTurno = (especialidad: string) =>
  `Hola, quiero pedir un turno de ${especialidad} en Aviat.`;

/**
 * Especialidades de consultorios externos con buscador.
 * Cada especialidad abre WhatsApp con el pedido de turno ya escrito.
 */
export default function Especialidades() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const helpId = useId();

  const resultados = useMemo(() => {
    const q = normalizar(query);
    return q ? ESPECIALIDADES.filter((e) => normalizar(e).includes(q)) : ESPECIALIDADES;
  }, [query]);

  return (
    <section aria-labelledby="especialidades-titulo" className="py-[clamp(56px,8vw,104px)]">
      <div className="mx-auto w-[min(1200px,100%-32px)]">
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(320px,420px)] lg:items-end" {...reveal()}>
          <div>
            <h2
              id="especialidades-titulo"
              className="font-heading text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold text-verde"
            >
              Especialidades
            </h2>
            <p className="mt-4 max-w-[56ch] text-[1.075rem] text-muted">
              Elegí la especialidad y te abrimos WhatsApp con el pedido de turno ya escrito.
              Consultá disponibilidad y horarios al momento de pedir tu turno.
            </p>
          </div>

          <div className="grid gap-2">
            <label htmlFor={inputId} className="text-sm font-semibold text-forest">
              Buscar especialidad
            </label>
            <div className="relative">
              <Search
                size={18}
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
              />
              <input
                id={inputId}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ej.: cardiología"
                aria-describedby={helpId}
                autoComplete="off"
                className="h-12 w-full rounded-full border border-line bg-white pr-11 pl-11 text-[1rem] text-ink transition-[border-color,box-shadow] duration-150 placeholder:text-[#6b6b6b] focus:border-forest focus:shadow-[0_0_0_3px_rgba(168,212,74,0.45)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Borrar búsqueda"
                  className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-mist hover:text-forest"
                >
                  <X size={16} aria-hidden />
                </button>
              )}
            </div>
            <p id={helpId} className="text-sm text-muted" aria-live="polite">
              {query
                ? `${resultados.length} ${resultados.length === 1 ? "resultado" : "resultados"}`
                : `${ESPECIALIDADES.length} especialidades`}
            </p>
          </div>
        </div>

        {resultados.length > 0 ? (
          <ul className="mt-10 grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {resultados.map((esp) => (
              <li key={esp} className="fade-item border-b border-line">
                <a
                  href={whatsappUrl(mensajeTurno(esp))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group -mx-3 flex items-center justify-between gap-4 rounded-xl px-3 py-4 transition-colors duration-300 hover:bg-mist"
                >
                  <span className="font-semibold text-forest">{esp}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-d opacity-80 transition-opacity duration-150 group-hover:opacity-100">
                    <WhatsappIcon size={16} />
                    Pedir turno
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 rounded-[var(--radius-media)] bg-mist px-6 py-12 text-center">
            <p className="font-heading text-xl font-semibold text-forest">
              No encontramos &ldquo;{query}&rdquo; en la lista
            </p>
            <p className="mx-auto mt-2 max-w-[44ch] text-muted">
              Revisá cómo está escrita o consultá directamente por WhatsApp.
            </p>
            <div className="mt-6 flex justify-center">
              <Button href={whatsappUrl(`Hola, quiero consultar por un turno de ${query}.`)}>
                <WhatsappIcon size={19} />
                Consultar por WhatsApp
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

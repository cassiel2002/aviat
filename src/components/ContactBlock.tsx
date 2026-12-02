"use client";

import { useState } from "react";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import clsx from "clsx";
import { CONFIG, mapsEmbedUrl, mapsUrl, telHref } from "@/lib/config";
import { reveal } from "@/lib/reveal";
import Button from "./Button";

/**
 * "Cómo llegar": datos de contacto y mapa embebido de Google Maps.
 * El mapa muestra un fondo neutro hasta cargar y aparece con un fundido.
 */
export default function ContactBlock({ titulo = "Cómo llegar" }: { titulo?: string }) {
  const [mapLoaded, setMapLoaded] = useState(false);

  const fila = "flex items-start gap-4 border-b border-line py-5";
  const icono =
    "mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-mist text-leaf-d";

  return (
    <section aria-labelledby="contacto-titulo" className="py-[clamp(56px,8vw,104px)]">
      <div className="mx-auto grid w-[min(1200px,100%-32px)] grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div {...reveal()}>
          <h2
            id="contacto-titulo"
            className="font-heading text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold text-verde"
          >
            {titulo}
          </h2>

          <dl className="mt-6 border-t border-line">
            <div className={fila}>
              <span className={icono} aria-hidden>
                <MapPin size={19} />
              </span>
              <div>
                <dt className="sr-only">Dirección</dt>
                <dd className="font-heading text-lg font-semibold text-forest">
                  {CONFIG.direccion}
                </dd>
                <dd className="text-muted">{CONFIG.ciudad}</dd>
              </div>
            </div>
            <div className={fila}>
              <span className={icono} aria-hidden>
                <Phone size={19} />
              </span>
              <div>
                <dt className="sr-only">Teléfono y WhatsApp</dt>
                <dd>
                  <a
                    href={telHref}
                    className="tabular font-heading text-lg font-semibold text-forest underline decoration-forest/20 transition-[text-decoration-color] duration-150 hover:decoration-forest"
                  >
                    {CONFIG.telefonoVisible}
                  </a>
                </dd>
                <dd className="text-muted">Teléfono y WhatsApp</dd>
              </div>
            </div>
            <div className={fila}>
              <span className={icono} aria-hidden>
                <Clock size={19} />
              </span>
              <div>
                <dt className="sr-only">Horario</dt>
                <dd className="tabular font-heading text-lg font-semibold text-forest">
                  {CONFIG.horarioGeneral}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8">
            <Button href={mapsUrl} variant="solid" trailing={<Navigation size={16} />}>
              Abrir en Google Maps
            </Button>
          </div>
        </div>

        <div
          className="relative min-h-[360px] overflow-hidden rounded-[var(--radius-media)] bg-mist lg:min-h-[460px]"
          {...reveal(120, "image")}
        >
          {!mapLoaded && (
            <div className="absolute inset-0 grid place-items-center text-sm text-muted" aria-hidden>
              Cargando mapa…
            </div>
          )}
          <iframe
            title={`Mapa: ${CONFIG.direccion}, ${CONFIG.ciudad}`}
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setMapLoaded(true)}
            className={clsx(
              "absolute inset-0 h-full w-full border-0 transition-opacity duration-500",
              mapLoaded ? "opacity-100" : "opacity-0"
            )}
          />
        </div>
      </div>
    </section>
  );
}

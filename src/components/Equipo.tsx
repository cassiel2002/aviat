import { EQUIPO, cld } from "@/lib/config";
import { reveal } from "@/lib/reveal";

/** Equipo médico. No se muestra mientras EQUIPO (config.ts) esté vacío. */
export default function Equipo() {
  if (EQUIPO.length === 0) return null;

  return (
    <section aria-labelledby="equipo-titulo" className="py-[clamp(56px,8vw,104px)]">
      <div className="mx-auto w-[min(1200px,100%-32px)]">
        <h2
          id="equipo-titulo"
          className="font-heading text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold text-verde"
          {...reveal()}
        >
          Equipo médico
        </h2>
        <ul className="mt-10 grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-8">
          {EQUIPO.map((m, i) => (
            <li key={m.nombre} {...reveal(i * 60)}>
              <figure className="m-0">
                <div className="mb-4 aspect-[4/5] overflow-hidden rounded-2xl bg-mist">
                  {m.foto && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cld(m.foto, 600)}
                      alt={`Retrato de ${m.nombre}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <figcaption>
                  <strong className="font-heading text-forest">{m.nombre}</strong>
                  <span className="block text-[0.95rem] text-muted">{m.especialidad}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

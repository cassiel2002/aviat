import Link from "next/link";
import { AREAS, CONFIG, INSTITUCIONAL, telHref, whatsappUrl } from "@/lib/config";

const linkCls =
  "text-[0.95rem] text-white/75 transition-colors duration-150 hover:text-white";

/** Pie: marca, accesos institucionales, áreas y contacto (estructura del sitio publicado). */
export default function Footer() {
  const areas = AREAS.filter((a) => a.slug !== "aviat");

  return (
    <footer className="bg-forest pt-16 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] text-white">
      <div className="mx-auto w-[min(1200px,100%-32px)]">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex items-baseline font-heading text-[1.75rem] font-bold tracking-tight text-white"
            >
              {CONFIG.nombre}
              <span className="ml-0.5 text-leaf" aria-hidden>
                +
              </span>
            </Link>
            <p className="mt-3 max-w-[30ch] text-[0.95rem] text-white/70">{CONFIG.subtitulo}</p>
          </div>

          <nav aria-label="Aviat">
            <h2 className="mb-4 font-heading text-[0.95rem] font-semibold text-leaf">Aviat</h2>
            <ul className="grid gap-2.5">
              {INSTITUCIONAL.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Áreas">
            <h2 className="mb-4 font-heading text-[0.95rem] font-semibold text-leaf">Áreas</h2>
            <ul className="grid gap-2.5">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={a.href} className={linkCls}>
                    {a.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-1">
            <h2 className="mb-4 font-heading text-[0.95rem] font-semibold text-leaf">Contacto</h2>
            <ul className="grid gap-2.5">
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  WhatsApp <span className="tabular">{CONFIG.telefonoVisible}</span>
                </a>
              </li>
              <li>
                <a href={telHref} className={linkCls}>
                  Llamar por teléfono
                </a>
              </li>
              <li>
                <Link href="/ubicacion/" className={linkCls}>
                  {CONFIG.direccion}
                </Link>
              </li>
              <li className="tabular text-[0.95rem] text-white/60">{CONFIG.horarioGeneral}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-2 border-t border-white/15 pt-6 text-[0.85rem] text-white/60">
          <span>
            © {new Date().getFullYear()} {CONFIG.nombre}. Todos los derechos reservados.
          </span>
          <span>
            {CONFIG.direccion}, {CONFIG.ciudad}
          </span>
        </div>
      </div>
    </footer>
  );
}

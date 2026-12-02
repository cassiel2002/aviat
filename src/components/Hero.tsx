import Link from "next/link";
import { Clock, MapPin, Navigation } from "lucide-react";
import { CONFIG, IMG, cld, mapsUrl, whatsappUrl } from "@/lib/config";
import Button from "./Button";
import { WhatsappIcon } from "./icons";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/**
 * Hero del inicio. Entrada clásica y sobria: titular, texto, botones y datos
 * aparecen uno tras otro con un fundido corto; la foto aparece con un fundido
 * suave. Todo en CSS (ver .fade-in en globals.css).
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mist/70 to-bone pt-[clamp(36px,6vw,80px)] pb-[clamp(56px,8vw,104px)]">
      <div className="mx-auto grid w-[min(1200px,100%-32px)] grid-cols-1 items-center gap-x-16 gap-y-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="max-w-[640px]">
          <h1
            className="fade-in font-heading text-[clamp(2.6rem,6.2vw,5rem)] leading-[1.03] font-bold tracking-[-0.035em] text-verde"
            style={delay(80)}
          >
            {CONFIG.lema}
          </h1>

          <p
            className="fade-in mt-7 max-w-[46ch] text-[1.125rem] leading-relaxed text-muted"
            style={delay(200)}
          >
            {CONFIG.subtitulo} en pleno centro de la ciudad, con espacios diseñados para
            que te sientas en calma desde que llegás.
          </p>

          <div className="fade-in mt-9 flex flex-wrap gap-3" style={delay(300)}>
            <Button href={whatsappUrl()} variant="solid">
              <WhatsappIcon size={19} />
              Escribinos por WhatsApp
            </Button>
            <Button href={mapsUrl} variant="outline" trailing={<Navigation size={16} />}>
              Cómo llegar
            </Button>
          </div>

          <dl
            className="fade-in mt-10 grid gap-x-8 gap-y-4 border-t border-line pt-6 text-[0.95rem] sm:grid-cols-2"
            style={delay(400)}
          >
            <div className="flex items-start gap-2.5">
              <dt className="sr-only">Dirección</dt>
              <MapPin size={18} className="mt-[3px] shrink-0 text-leaf-d" aria-hidden />
              <dd>
                <Link
                  href="/ubicacion/"
                  className="font-semibold text-forest underline decoration-forest/25 transition-[text-decoration-color] duration-150 hover:decoration-forest"
                >
                  {CONFIG.direccion}
                </Link>
                <span className="block text-muted">{CONFIG.ciudad}</span>
              </dd>
            </div>
            <div className="flex items-start gap-2.5">
              <dt className="sr-only">Horario de atención</dt>
              <Clock size={18} className="mt-[3px] shrink-0 text-leaf-d" aria-hidden />
              <dd className="tabular">
                <span className="font-semibold text-forest">Lunes a sábado</span>
                <span className="block text-muted">08:00 a 22:00 h</span>
              </dd>
            </div>
          </dl>
        </div>

        <div
          className="fade-in-soft relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] bg-mist shadow-[0_30px_60px_-36px_rgba(27,67,96,0.55)] sm:aspect-[16/11] lg:aspect-[4/5]"
          style={delay(150)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cld(IMG.fachada, 1400)}
            alt="Frente del Centro Quirúrgico y de Medicina Ambulatoria Aviat"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

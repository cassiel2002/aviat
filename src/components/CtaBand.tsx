import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONFIG, INSTITUCIONAL, telHref, whatsappUrl } from "@/lib/config";
import { reveal } from "@/lib/reveal";
import Button from "./Button";
import { WhatsappIcon } from "./icons";

/** Cierre de página: pedido de turno + accesos institucionales ("Conocé Aviat"). */
export default function CtaBand({ titulo = "Sacá tu turno por WhatsApp" }: { titulo?: string }) {
  return (
    <section className="px-4 pb-[clamp(48px,7vw,96px)]">
      <div
        className="mx-auto w-[min(1200px,100%)] rounded-[var(--radius-media)] bg-forest px-[clamp(24px,5vw,72px)] py-[clamp(40px,6vw,80px)] text-white"
        {...reveal()}
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="font-heading text-[clamp(1.9rem,4vw,3rem)] font-bold">{titulo}</h2>
            <p className="mt-4 max-w-[48ch] text-[1.075rem] text-white/80">
              Escribinos al{" "}
              <a href={telHref} className="tabular font-semibold text-white underline decoration-white/30 hover:decoration-white">
                {CONFIG.telefonoVisible}
              </a>{" "}
              o acercate a {CONFIG.direccion}. {CONFIG.horarioGeneral}.
            </p>
            <div className="mt-8">
              <Button href={whatsappUrl()} variant="light">
                <WhatsappIcon size={19} />
                Escribinos por WhatsApp
              </Button>
            </div>
          </div>

          <nav aria-label="Conocé Aviat">
            <h3 className="mb-4 font-heading text-base font-semibold text-leaf">Conocé Aviat</h3>
            <ul className="border-t border-white/15">
              {INSTITUCIONAL.map((link) => (
                <li key={link.href} className="border-b border-white/15">
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between py-4 text-[1.05rem] font-semibold transition-colors duration-150 hover:text-leaf"
                  >
                    {link.label}
                    <ArrowRight
                      size={18}
                      aria-hidden
                      className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

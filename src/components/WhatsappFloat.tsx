import { whatsappUrl } from "@/lib/config";
import { WhatsappIcon } from "./icons";

/**
 * Botón flotante de WhatsApp. Aparece con un fundido a 1 s de la carga
 * (CSS: .fade-in) y responde al toque con scale(0.95). Sin animaciones en bucle.
 */
export default function WhatsappFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fade-in fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] z-40 grid size-14 place-items-center rounded-full bg-verde text-white shadow-[0_14px_30px_-10px_rgba(27,67,96,0.6)] transition-[transform,background-color] duration-[160ms] ease-[var(--ease-out)] hover:bg-leaf-d active:scale-95 sm:right-6 sm:bottom-6"
      style={{ "--delay": "1000ms" } as React.CSSProperties}
    >
      <WhatsappIcon size={28} />
    </a>
  );
}

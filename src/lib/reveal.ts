import type { CSSProperties } from "react";

/**
 * Props para un revelado clásico al hacer scroll (fundido + ascenso de 14 px).
 * Lo activa RevealObserver; los estilos están en globals.css.
 *
 *   <div {...reveal()} />            → fundido con ascenso
 *   <div {...reveal(120)} />         → con retraso en ms (escalonados)
 *   <div {...reveal(0, "image")} />  → solo fundido, para fotos
 */
export function reveal(delayMs = 0, kind: "up" | "image" = "up") {
  return {
    "data-reveal": kind === "image" ? "image" : "",
    style: (delayMs ? { "--delay": `${delayMs}ms` } : undefined) as CSSProperties | undefined,
  };
}

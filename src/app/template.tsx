import { ViewTransition, type ReactNode } from "react";

/**
 * Transición entre páginas con la View Transitions API del navegador:
 * la página que sale se desvanece rápido (160 ms) y la nueva entra con un
 * leve ascenso. Los títulos de área con `name` compartido se transforman
 * de una página a otra (ver AreaTitle). Sin soporte del navegador, la
 * navegación funciona igual, sin animación.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Un único IntersectionObserver para todo el sitio: marca con `data-inview`
 * los elementos `[data-reveal]` cuando entran en pantalla (una sola vez).
 * Las animaciones en sí viven en CSS (globals.css), sobre transform/opacity/clip-path.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const show = (el: Element) => el.setAttribute("data-inview", "");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // También revela lo que quedó por encima (scroll restaurado o salto a un ancla).
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );

    const observeAll = () =>
      document
        .querySelectorAll("[data-reveal]:not([data-inview])")
        .forEach((el) => io.observe(el));

    observeAll();
    // Contenido que aparece después (acordeones, filtros) también se observa.
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}

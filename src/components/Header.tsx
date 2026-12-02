"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/logo-aviat.webp";
import { CONFIG, NAV, whatsappUrl, type NavItem } from "@/lib/config";
import { WhatsappIcon } from "./icons";

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

function isActive(pathname: string, item: NavItem) {
  const current = norm(pathname);
  if (item.children) return item.children.some((c) => norm(c.href) === current);
  return norm(item.href) === current;
}

/** Subrayado fijo bajo el ítem de la página actual. */
function ActiveMark() {
  return (
    <span
      aria-hidden
      className="absolute inset-x-3 -bottom-[3px] h-[2px] rounded-full bg-verde"
    />
  );
}

function Dropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // Si el hover acaba de abrir el menú, el clic que sigue no debe cerrarlo.
  const openedByHover = useRef(false);
  const active = isActive(pathname, item);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Cierra al cambiar de página (ajuste durante el render, sin efecto).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Apertura por hover solo con mouse; el toque y el teclado usan el botón.
  const onEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    // Pequeña espera: pasar el mouse por encima sin querer no lo abre.
    closeTimer.current = window.setTimeout(() => {
      if (!open) openedByHover.current = true;
      setOpen(true);
    }, 90);
  };
  const onLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    openedByHover.current = false;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 240);
  };

  return (
    <div ref={wrapRef} className="relative" onPointerEnter={onEnter} onPointerLeave={onLeave}>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          window.clearTimeout(closeTimer.current);
          if (openedByHover.current) {
            openedByHover.current = false;
            setOpen(true);
            return;
          }
          setOpen((v) => !v);
        }}
        className={clsx(
          "relative flex items-center gap-1 rounded-full px-3 py-2 text-[0.95rem] font-semibold transition-colors duration-150",
          active || open ? "text-forest" : "text-leaf-d hover:text-forest"
        )}
      >
        {item.label}
        <ChevronDown
          size={16}
          strokeWidth={2.25}
          aria-hidden
          className={clsx(
            "transition-transform duration-300 ease-[var(--ease-in-out)]",
            open && "rotate-180"
          )}
        />
        {active && <ActiveMark />}
      </button>

      {/* Panel: entra desde su disparador (origin top-left), 160 ms ease-out. Sale más rápido. */}
      <div
        id={id}
        data-nav-dropdown
        data-open={open || undefined}
        className={clsx(
          "absolute top-full left-0 z-10 pt-2 origin-top-left",
          "transition-[opacity,transform,visibility] ease-[var(--ease-out)]",
          open
            ? "visible translate-y-0 scale-100 opacity-100 duration-[300ms]"
            : "invisible -translate-y-1.5 scale-[0.98] opacity-0 duration-[220ms]"
        )}
      >
        <ul className="min-w-[220px] rounded-2xl border border-line bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(27,67,96,0.35)]">
          {item.children?.map((child) => {
            const current = norm(child.href) === norm(pathname);
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  aria-current={current ? "page" : undefined}
                  className={clsx(
                    "block rounded-xl px-3.5 py-2.5 text-[0.95rem] font-medium transition-colors duration-200",
                    current ? "bg-mist text-forest" : "text-ink hover:bg-mist hover:text-forest"
                  )}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Navegar desde el menú móvil: la página anterior está tapada por el menú, así
  // que la transición no la muestra; el menú se disuelve directo en la nueva.
  const markNavFromMenu = useCallback(() => {
    const root = document.documentElement;
    root.dataset.navFrom = "menu";
    window.setTimeout(() => delete root.dataset.navFrom, 1200);
  }, []);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  // Menú móvil abierto: frena el scroll de fondo y cierra con Escape.
  useEffect(() => {
    if (!menuOpen) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // En móvil se listan todas las páginas, incluida Diagnóstico por imagen.
  const mobileLinks = [
    ...NAV.flatMap((item) =>
      item.children ? item.children : [{ href: item.href, label: item.label }]
    ),
    { href: "/diagnostico-por-imagen/", label: "Diagnóstico por imagen" },
  ];

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 bg-white transition-[box-shadow,border-color] duration-200",
        "border-b",
        scrolled || menuOpen
          ? "border-line shadow-[0_8px_24px_-20px_rgba(27,67,96,0.5)]"
          : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-[68px] w-[min(1200px,100%-32px)] items-center justify-between gap-6 lg:h-[76px]">
        <Link
          href="/"
          aria-label={`${CONFIG.nombre}, ${CONFIG.subtitulo}. Ir al inicio`}
          className="shrink-0 rounded-lg transition-transform duration-150 active:scale-[0.97]"
        >
          <Image
            src={logo}
            alt=""
            priority
            className="h-[40px] w-auto lg:h-[46px]"
            sizes="80px"
          />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <Dropdown item={item} pathname={pathname} />
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item) ? "page" : undefined}
                    className={clsx(
                      "relative block rounded-full px-3 py-2 text-[0.95rem] font-semibold transition-colors duration-150",
                      isActive(pathname, item) ? "text-forest" : "text-leaf-d hover:text-forest"
                    )}
                  >
                    {item.label}
                    {isActive(pathname, item) && <ActiveMark />}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-[0.95rem] font-semibold text-white transition-[transform,background-color] duration-[160ms] ease-[var(--ease-out)] hover:bg-[var(--forest-press)] active:scale-[0.97] max-sm:px-4"
          >
            <WhatsappIcon size={18} />
            Sacar turno
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-full text-forest transition-[transform,background-color] duration-150 hover:bg-mist active:scale-[0.94] lg:hidden"
          >
            {menuOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      {/* Menú móvil: baja 8 px y aparece; los enlaces entran escalonados (35 ms). */}
      <div
        id="menu-movil"
        className={clsx(
          "fixed inset-x-0 top-[68px] bottom-0 overflow-y-auto bg-white px-4 pb-10 lg:hidden",
          "transition-[opacity,transform,visibility] ease-[var(--ease-out)]",
          menuOpen
            ? "visible translate-y-0 opacity-100 duration-[420ms]"
            : "invisible -translate-y-3 opacity-0 duration-[280ms]"
        )}
      >
        <nav aria-label="Menú" className="mx-auto w-[min(1200px,100%)] pt-4">
          <ul>
            {mobileLinks.map((link, i) => {
              const current = norm(link.href) === norm(pathname);
              return (
                <li
                  key={link.href}
                  className={clsx(
                    "border-b border-line transition-[opacity,transform] duration-[450ms] ease-[var(--ease-out)]",
                    menuOpen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  )}
                  style={{ transitionDelay: menuOpen ? `${100 + i * 45}ms` : "0ms" }}
                >
                  <Link
                    href={link.href}
                    // Si cambia de página, el menú se cierra dentro de la transición
                    // (se desvanece mientras entra la página nueva). Si es la misma, se cierra acá.
                    onClick={current ? closeMenu : markNavFromMenu}
                    aria-current={current ? "page" : undefined}
                    className={clsx(
                      "flex items-center justify-between py-4 font-heading text-xl font-semibold tracking-tight",
                      current ? "text-verde" : "text-forest"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-sm text-muted">
            {CONFIG.direccion}, {CONFIG.ciudad}
            <br />
            {CONFIG.horarioGeneral}
          </p>
        </nav>
      </div>
    </header>
  );
}

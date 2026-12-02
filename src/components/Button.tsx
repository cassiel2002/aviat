import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import clsx from "clsx";

type Variant = "solid" | "outline" | "light";

/*
 * Respuesta al toque: scale(0.97) en :active con 160 ms ease-out (emil-design-eng).
 * Transiciones de propiedades concretas, nunca `all`.
 * En Tailwind v4, `hover:` solo aplica en dispositivos con hover real, así que
 * en pantallas táctiles no quedan estados "pegados".
 */
const base =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.975rem] font-semibold leading-none select-none " +
  "transition-[transform,background-color,color,border-color] duration-[250ms] ease-[var(--ease-out)] active:scale-[0.97]";

const variants: Record<Variant, string> = {
  solid: "bg-forest text-white hover:bg-[var(--forest-press)]",
  outline: "border border-forest/25 bg-white text-forest hover:border-forest",
  light: "bg-white text-forest hover:bg-leaf",
};

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  children: ReactNode;
  /** Ícono al final: se desplaza 3 px al pasar el mouse. */
  trailing?: ReactNode;
  /** Tipos de transición para la navegación interna (View Transitions). */
  transitionTypes?: string[];
}

/** Botón-enlace del sitio. Rutas internas con next/link; externas abren en pestaña nueva. */
export default function Button({
  href,
  variant = "solid",
  children,
  trailing,
  className,
  transitionTypes,
  ...props
}: ButtonProps) {
  const classes = clsx(base, variants[variant], className);
  const isInternal = href.startsWith("/") && !href.startsWith("//");

  const content = (
    <>
      {children}
      {trailing && (
        <span
          aria-hidden
          className="inline-flex transition-transform duration-300 ease-[var(--ease-out)] group-hover/btn:translate-x-[3px]"
        >
          {trailing}
        </span>
      )}
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={classes} transitionTypes={transitionTypes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
      {content}
    </a>
  );
}

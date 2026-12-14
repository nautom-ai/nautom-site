import Link from "next/link";
import type { ReactNode } from "react";

export function Icon({ children, size = 20 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}
export function Arrow() {
  return (
    <Icon>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </Icon>
  );
}
export function Circuit() {
  return (
    <Icon size={26}>
      <path d="M3 5h4q4 0 5 4t5 3h4M3 19h4q4 0 5-4" />
      <circle cx="3" cy="5" r="1.5" />
      <circle cx="3" cy="19" r="1.5" />
      <circle cx="21" cy="12" r="1.5" />
    </Icon>
  );
}
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link className="link" href={href}>
      {children}
      <Arrow />
    </Link>
  );
}
export function Closing() {
  return (
    <section className="wrap end">
      <h2>
        ¿Qué tarea se repite <br />
        en tu empresa<span>?</span>
      </h2>
      <Link className="button" href="/contact">
        Contanos tu caso <Arrow />
      </Link>
    </section>
  );
}

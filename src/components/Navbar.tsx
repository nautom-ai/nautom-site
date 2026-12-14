"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./landing/Shared";

const links = [
  ["/#agentes", "Agentes"],
  ["/casos", "Casos"],
  ["/productos", "Productos"],
  ["/#como", "Cómo trabajamos"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const dark = ["/", "/privacidad", "/terminos"].includes(pathname);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        close();
        trigger.current?.focus();
      }
    }
    header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus({ preventScroll: true });
    window.addEventListener("pointerdown", outside);
    window.addEventListener("keydown", escape);
    window.addEventListener("popstate", close);
    return () => {
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <div className="landing">
      <header
        className={dark ? "night" : ""}
        ref={header}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <div className="wrap head">
          <Link href="/" className="logo" aria-label="Nautom, inicio" onClick={() => setOpen(false)}>
            <Image
              src={dark ? "/logo-white-copper.svg" : "/logo-navy-copper.svg"}
              alt="Nautom"
              width={154}
              height={16}
              loading="eager"
            />
          </Link>
          <nav id="menu" aria-label="Principal" className={open ? "open" : ""}>
            {links.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="contact" onClick={() => setOpen(false)}>
            Hablemos{" "}
            <Icon size={17}>
              <path d="M6 18 18 6M6 6h12v12" />
            </Icon>
          </Link>
          <button
            ref={trigger}
            className="menu"
            type="button"
            aria-label="Menú"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <Icon size={24}>
              <path d="M3 8h18M3 16h18" />
            </Icon>
            <Icon>
              <path d="m6 6 12 12M6 18 18 6" />
            </Icon>
          </button>
        </div>
      </header>
    </div>
  );
}

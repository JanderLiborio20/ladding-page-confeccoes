"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Localização", href: "#localizacao" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-gold bg-field text-on-field">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2 md:px-8">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Vitória Confecções & Serigrafia"
            width={44}
            height={44}
          />
          <span className="text-base font-semibold tracking-tight text-on-field">
            Vitória Confecções
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-sm font-medium text-on-field-2 underline-offset-[0.4em] transition-colors hover:text-on-field hover:underline hover:decoration-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-on-field md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-celular"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="menu-celular"
          aria-label="Principal"
          className="border-t border-on-field-rule/40 bg-field-deep px-5 pb-3 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-on-field-rule/20 py-3.5 text-base font-medium text-on-field last:border-b-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

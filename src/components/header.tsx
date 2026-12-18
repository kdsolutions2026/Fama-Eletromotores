"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  MapPin,
  Phone,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { categories } from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const products = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        if (products.current) products.current.open = false;
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);
  function closeMenu() {
    setOpen(false);
    if (products.current) products.current.open = false;
  }
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <MapPin size={14} aria-hidden="true" />
            {site.city}
          </span>
          <a href={site.phoneHref}>
            <Phone size={14} aria-hidden="true" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="container header-inner">
        <Link
          href="/"
          aria-label="FAMA Eletromotores, página inicial"
          onClick={closeMenu}
          className="brand"
        >
          <Image
            src="/images/logo-fama.webp"
            alt="FAMA Eletromotores"
            width={180}
            height={66}
            priority
          />
        </Link>
        <button
          ref={menuButton}
          className="menu-toggle icon-button"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          aria-label="Principal"
          className={`main-navigation ${open ? "is-open" : ""}`}
        >
          <Link
            href="/"
            className={path === "/" ? "active" : ""}
            onClick={closeMenu}
          >
            Início
          </Link>
          <details ref={products} className="products-menu">
            <summary className={path.startsWith("/catalogo") ? "active" : ""}>
              Produtos <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div className="products-dropdown">
              <Link href="/catalogo" onClick={closeMenu}>
                Todos os equipamentos
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/catalogo/${category.slug}`}
                  onClick={closeMenu}
                >
                  {category.shortTitle}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/#servicos" onClick={closeMenu}>
            Serviços
          </Link>
          <Link
            href="/sobre"
            className={path === "/sobre" ? "active" : ""}
            onClick={closeMenu}
          >
            Sobre nós
          </Link>
          <Link href="/#avaliacoes" onClick={closeMenu}>
            Avaliações
          </Link>
          <Link
            href="/contato"
            className={path === "/contato" ? "active" : ""}
            onClick={closeMenu}
          >
            Contato
          </Link>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary header-quote"
            data-event="quote_request"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Solicitar orçamento
          </a>
        </nav>
      </div>
    </header>
  );
}

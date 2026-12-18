"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function ContactPreview() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    function readFragment() {
      const params = new URLSearchParams(window.location.hash.slice(1));
      setMessage(params.get("text")?.slice(0, 6000) ?? "");
    }
    readFragment();
    window.addEventListener("hashchange", readFragment);
    return () => window.removeEventListener("hashchange", readFragment);
  }, []);

  return (
    <section className="section section-muted">
      <div className="container demo-preview">
        <p className="eyebrow">Simulação de atendimento</p>
        <h1 className="page-heading">
          {message ? "Prévia do orçamento" : "Atendimento comercial"}
        </h1>
        <div aria-live="polite">
          {message === null ? null : message ? (
            <>
              <p>Veja como ficaria a mensagem de WhatsApp. Nada foi enviado.</p>
              <blockquote>{message}</blockquote>
            </>
          ) : (
            <p>
              A ligação está desativada nesta demonstração. Escolha um equipamento
              no catálogo e use o botão de WhatsApp para visualizar a consulta.
            </p>
          )}
        </div>
        <Link className="button button-primary" href="/catalogo">
          Explorar catálogo
        </Link>
      </div>
    </section>
  );
}

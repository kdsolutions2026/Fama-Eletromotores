import Link from "next/link";
import { Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container not-found-content">
        <Search aria-hidden="true" size={42} strokeWidth={1.5} />
        <p className="eyebrow">Página não encontrada</p>
        <h1 className="page-heading">Vamos encontrar o que você procura</h1>
        <p className="lead">
          O endereço pode ter mudado. Acesse o catálogo para consultar motores
          elétricos, bombas d’água e redutores.
        </p>
        <div className="contact-actions">
          <Link className="button button-primary" href="/catalogo">
            Ir para o catálogo
          </Link>
          <Link className="button button-secondary" href="/">
            Voltar ao início
          </Link>
        </div>
      </div>
    </section>
  );
}

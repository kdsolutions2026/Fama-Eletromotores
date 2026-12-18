import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CategoryCard } from "@/components/category-card";
import { categories, getCategory } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { parseSearch } from "@/lib/search";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  path: "/catalogo",
  title: "Catálogo de motores, bombas e redutores",
  description:
    "Veja o catálogo de motores elétricos, bombas d’água e redutores da FAMA em Rio Preto. Consulte disponibilidade e valores pelo WhatsApp.",
});

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; categoria?: string | string[] }>;
}) {
  const { q, categoria } = await searchParams;
  const result = parseSearch(typeof q === "string" ? q.slice(0, 180) : "");
  const { query } = result;
  const selectedCategory = getCategory(
    query ? result.category : typeof categoria === "string" ? categoria : undefined,
  );
  const visibleCategories = selectedCategory
    ? [selectedCategory]
    : result.isMotorSearch
      ? categories.filter(({ slug }) => slug.startsWith("motores-"))
      : categories;
  const hasFilter = Boolean(query || selectedCategory);
  const needsSearchHelp = query && !selectedCategory && !result.isMotorSearch;
  const count = visibleCategories.length;
  const imageSizes = count === 1
    ? "(max-width: 476px) calc(100vw - 36px), 440px"
    : "(max-width: 1023px) 50vw, (max-width: 1320px) 25vw, 295px";

  return (
    <section className="catalog-page" aria-labelledby="pesquisa">
      <div className="container">
        <Breadcrumbs items={[{ label: "Catálogo" }]} />
        <h1 className="page-heading" id="pesquisa">
          Catálogo de equipamentos
        </h1>
        <div className="catalog-controls" id="consulta">
          <nav
            className="catalog-filters"
            aria-label="Filtrar por tipo de equipamento"
          >
            <Link
              href="/catalogo#consulta"
              aria-current={hasFilter ? undefined : "true"}
              data-event={hasFilter ? "filters_clear" : undefined}
            >
              Todos
            </Link>
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/catalogo?categoria=${category.slug}#consulta`}
                aria-current={
                  category.slug === selectedCategory?.slug ? "true" : undefined
                }
                data-event="filter_use"
                data-category={category.slug}
              >
                {category.shortTitle}
              </Link>
            ))}
          </nav>
          <p className="catalog-result-count" role="status">
            {count} {count === 1 ? "tipo" : "tipos"}
          </p>
        </div>
        {query && (
          <p className="catalog-search-note">
            <strong>Busca por “{query}”</strong>
            {needsSearchHelp && ". Escolha um tipo de equipamento ou peça ajuda."}
          </p>
        )}
        <div className="catalog-grid">
          {visibleCategories.map((category) => (
            <CategoryCard
              key={category.slug}
              category={category}
              query={query}
              sizes={imageSizes}
              heading="h2"
            />
          ))}
        </div>
        {needsSearchHelp && (
          <a
            className="text-link catalog-search-help"
            href={buildWhatsAppUrl({ query, help: true })}
            target="_blank"
            rel="noopener noreferrer"
            data-event="whatsapp_click"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Pedir ajuda pelo WhatsApp
          </a>
        )}
      </div>
    </section>
  );
}

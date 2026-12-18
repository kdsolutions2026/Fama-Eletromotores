import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EquipmentTerms } from "@/components/equipment-terms";
import { ProductImage } from "@/components/product-image";
import { categories, getCategory } from "@/lib/catalog";
import { categoryDetails } from "@/lib/category-details";
import { pageMetadata } from "@/lib/metadata";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return categories.map((category) => ({ categoria: category.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;
  const category = getCategory(categoria);
  if (!category) return { title: "Categoria não encontrada" };
  return pageMetadata({
    path: `/catalogo/${category.slug}`,
    title: `${category.title} em São José do Rio Preto`,
    description: `${category.description} Consulte disponibilidade e valores com a FAMA pelo WhatsApp.`,
    image: { url: category.image, width: 1448, height: 1086, alt: category.alt },
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ categoria: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const [{ categoria }, { q }] = await Promise.all([params, searchParams]);
  const category = getCategory(categoria);
  if (!category) notFound();
  const details = categoryDetails[category.slug];
  const { applications } = details;
  const query = typeof q === "string" ? q.trim().slice(0, 180) : "";
  const catalogHref = query
    ? `/catalogo?${new URLSearchParams({ q: query })}#consulta`
    : "/catalogo";
  return (
    <>
      <section className="category-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Catálogo", href: catalogHref },
              { label: category.shortTitle },
            ]}
          />
          <div className="category-hero-layout">
            <div>
              <p className="eyebrow">Equipamentos FAMA</p>
              <h1 className="page-heading">{category.title}</h1>
              <p className="lead">{category.description}</p>
              <EquipmentTerms warrantyHref="#garantia" />
              <p>
                Consulte modelos, disponibilidade e valores com nossa equipe.
              </p>
              <a
                id="consulta"
                className="button button-primary"
                href={buildWhatsAppUrl({ category: category.slug, query })}
                target="_blank"
                rel="noopener noreferrer"
                data-event="quote_request"
                data-category={category.slug}
              >
                <MessageCircle size={18} aria-hidden="true" />
                Chamar no WhatsApp
              </a>
            </div>
            <figure>
              <div className="category-detail-image">
                <ProductImage
                  src={category.image}
                  alt={category.alt}
                  priority
                  sizes="(max-width:767px) 100vw, 45vw"
                />
              </div>
              <figcaption>
                Imagem de referência. Consulte as configurações disponíveis.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="category-warranty" aria-labelledby="garantia">
        <div className="container">
          <div className="category-warranty-content">
            <h2 id="garantia">Como funciona a garantia de 6 meses</h2>
            <p>
              A FAMA avalia o equipamento e realiza o reparo quando identifica
              uma falha decorrente do recondicionamento ou da montagem feita
              pela equipe.
            </p>
            <p>
              Danos comprovadamente causados por mau uso ficam fora dessa
              cobertura. A garantia da FAMA complementa os direitos previstos
              no Código de Defesa do Consumidor.
            </p>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="especificacoes">
        <div className="container">
          <h2 id="especificacoes">Aplicações e especificações</h2>
          <div className="two-column category-specifications-layout">
            <div className="category-specifications-copy">
              <h3>Como funciona</h3>
              <p>{details.operation}</p>
              {applications && (
                <>
                  <h3>{applications.title}</h3>
                  <p>{applications.description}</p>
                  <a
                    className="text-link"
                    href={applications.source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {applications.source.label}
                  </a>
                </>
              )}
            </div>
            <div>
              <h3>O que conferir na escolha</h3>
              <dl className="category-specifications">
                {details.specifications.map(({ label, description }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
              <p>{details.quoteTip}</p>
              <a
                className="text-link"
                href={details.selectionSource.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {details.selectionSource.label}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

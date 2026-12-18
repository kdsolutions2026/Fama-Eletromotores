import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { Category } from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { EquipmentTerms } from "./equipment-terms";
import { ProductImage } from "./product-image";

export function CategoryCard({
  category,
  query = "",
  sizes,
  heading: Heading = "h3",
}: {
  category: Category;
  query?: string;
  sizes?: string;
  heading?: "h2" | "h3";
}) {
  const search = query ? `?${new URLSearchParams({ q: query })}` : "";

  return (
    <article className="category-card">
      <Link
        href={`/catalogo/${category.slug}${search}`}
        className="category-card-details"
        aria-label={`Ver detalhes de ${category.shortTitle.toLowerCase()}`}
        data-event="category_select"
        data-category={category.slug}
      >
        <div className="category-image">
          <ProductImage src={category.image} alt={category.alt} sizes={sizes} />
        </div>
        <div className="category-card-content">
          <Heading className="category-card-title">
            {category.shortTitle}
          </Heading>
          <EquipmentTerms />
          <span className="category-card-action">
            Ver detalhes <ArrowRight size={16} aria-hidden="true" />
          </span>
        </div>
      </Link>
      <a
        className="button button-primary category-card-whatsapp"
        href={buildWhatsAppUrl({ category: category.slug, query })}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chamar no WhatsApp sobre ${category.shortTitle}`}
        data-event="quote_request"
        data-category={category.slug}
      >
        <MessageCircle size={16} aria-hidden="true" />
        <span>Chamar no WhatsApp</span>
      </a>
    </article>
  );
}

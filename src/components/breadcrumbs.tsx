import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteUrl } from "@/lib/site";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const allItems = [{ label: "Início", href: "/" }, ...items];
  return (
    <>
      <nav className="breadcrumbs" aria-label="Caminho de navegação">
        <ol>
          {allItems.map((item, index) => (
            <li key={item.label}>
              {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: allItems.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.label,
              ...(item.href ? { item: new URL(item.href, siteUrl).href } : {}),
            })),
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, MapPin } from "lucide-react";
import { CategoryCarousel } from "@/components/category-carousel";
import {
  AboutPreview,
  Benefits,
  Faq,
  FinalContact,
  Reviews,
  Services,
} from "@/components/home-sections";
import { categories } from "@/lib/catalog";
import { pageMetadata } from "@/lib/metadata";
import { site, siteUrl, socialProfiles } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const homeTitle = `${site.name} | Motores elétricos em São José do Rio Preto`;

export const metadata = {
  ...pageMetadata({
    path: "/",
    title: homeTitle,
    description:
      "Encontre motores trifásicos WEG, motores monofásicos, bombas d’água e redutores em São José do Rio Preto. Consulte especificações e solicite orçamento pelo WhatsApp.",
  }),
  title: { absolute: homeTitle },
};

const homeUrl = new URL("/", siteUrl).href;
const businessId = `${homeUrl}#empresa`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#site`,
      name: site.name,
      url: homeUrl,
      inLanguage: "pt-BR",
      publisher: { "@id": businessId },
    },
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: site.name,
      url: homeUrl,
      logo: new URL("/images/logo-fama.webp", siteUrl).href,
      image: new URL("/images/og-fama-fachada.jpg", siteUrl).href,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      hasMap: site.maps,
      sameAs: socialProfiles.map(({ href }) => href),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">
              <span />
              Soluções em motores e equipamentos
            </p>
            <h1>
              Encontre o equipamento certo para sua <em>necessidade.</em>
            </h1>
            <p className="hero-description">
              Motores elétricos, bombas d’água e redutores com atendimento
              especializado para ajudar você a encontrar a solução ideal.
            </p>
            <div className="hero-actions">
              <Link href="#equipamentos" className="button button-primary">
                Encontrar meu equipamento
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
                data-event="quote_request"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Solicitar orçamento
              </a>
            </div>
            <p className="hero-location">
              <MapPin size={16} aria-hidden="true" />
              São José do Rio Preto – SP
            </p>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-facade">
              <div className="hero-visual-photo">
                <Image
                  src="/images/fachada-fama-frontal.webp"
                  alt="Vista frontal da fachada azul da FAMA Eletromotores"
                  fill
                  sizes="(max-width: 767px) calc(100vw - 36px), (max-width: 1320px) 56vw, 675px"
                  loading="eager"
                  fetchPriority="high"
                  data-source="client"
                  data-subject="Fachada da FAMA Eletromotores"
                />
              </div>
              <div className="hero-visual-logo">
                <Image
                  src="/images/logo-fama.webp"
                  alt=""
                  width={136}
                  height={47}
                  loading="eager"
                />
              </div>
            </div>
            {categories.map((equipment) => (
              <div className="hero-visual-photo" key={equipment.slug}>
                <Image
                  src={equipment.image}
                  alt={equipment.alt}
                  fill
                  sizes="(max-width: 767px) calc((100vw - 44px) / 2), (max-width: 950px) 28vw, (max-width: 1320px) 14vw, 165px"
                  loading="eager"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="equipamentos" className="section equipment-section">
        <div className="container">
          <div className="section-heading">
            <h2 id="consulta">Nossos equipamentos</h2>
            <Link href="/catalogo" className="text-link">
              Explorar catálogo completo
            </Link>
          </div>
          <CategoryCarousel />
        </div>
      </section>
      <Services />
      <Benefits />
      <AboutPreview />
      <Reviews />
      <Faq />
      <FinalContact />
    </>
  );
}

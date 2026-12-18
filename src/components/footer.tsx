import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { categories } from "@/lib/catalog";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { site, socialProfiles } from "@/lib/site";
import { ContactActionIcon } from "./contact-action-icon";
import { SocialProfileLink } from "./social-profile-link";

export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="FAMA Eletromotores, início">
              <Image
                src="/images/logo-fama.webp"
                alt="FAMA Eletromotores"
                width={180}
                height={66}
              />
            </Link>
            <p>
              Motores elétricos, bombas d’água e redutores. A solução começa com
              uma boa conversa.
            </p>
            <span className="footer-location">
              <MapPin size={17} aria-hidden="true" />
              <span>
                {site.address.street}<br />
                {site.city}
              </span>
            </span>
          </div>
          <div>
            <h2>Equipamentos</h2>
            <ul>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/catalogo/${category.slug}`}>
                    {category.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>A FAMA</h2>
            <ul>
              <li>
                <Link href="/sobre">Sobre nós</Link>
              </li>
              <li>
                <Link href="/#avaliacoes">Avaliações</Link>
              </li>
              <li>
                <Link href="/contato">Contato e localização</Link>
              </li>
              <li>
                <Link href="/politica-de-privacidade">
                  Política de privacidade
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2>Fale com a gente</h2>
            <ul>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="whatsapp_click"
                  aria-label={`WhatsApp da FAMA, ${site.whatsappDisplay}`}
                >
                  <ContactActionIcon action="whatsapp" />
                  {site.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={site.phoneHref}>
                  <ContactActionIcon action="phone" />
                  Simular contato
                </a>
              </li>
              {socialProfiles.map((profile) => (
                <li key={profile.platform}>
                  <SocialProfileLink profile={profile} iconSize={24} />
                </li>
              ))}
              <li>
                <a
                  href={site.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-event="directions_click"
                >
                  <ContactActionIcon action="directions" />
                  Como chegar
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} FAMA Eletromotores. Todos os direitos
            reservados.
          </span>
          <span>
            Desenvolvido por{" "}
            <a
              href="https://www.instagram.com/kdsolutions.br/"
              target="_blank"
              rel="noopener noreferrer"
            >
              KD-Solutions
            </a>
          </span>
        </div>
      </footer>
      <a
        className="floating-whatsapp"
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar com a FAMA pelo WhatsApp"
        data-event="whatsapp_click"
      >
        <Image
          src="/images/whatsapp-white.svg"
          alt=""
          width={26}
          height={26}
          unoptimized
        />
      </a>
    </>
  );
}

import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactActions, LocationPanel } from "@/components/institutional";
import {
  SocialProfileIcon,
  SocialProfileLink,
} from "@/components/social-profile-link";
import { pageMetadata } from "@/lib/metadata";
import { site, socialProfiles } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  path: "/contato",
  title: "Contato e localização",
  description: `Conheça os canais de atendimento da FAMA Eletromotores na ${site.address.street}, em ${site.address.locality}.`,
});

export default function ContactPage() {
  return (
    <section className="section institutional-hero">
      <div className="container">
        <Breadcrumbs items={[{ label: "Contato" }]} />
        <div className="two-column">
          <div>
            <p className="eyebrow">Contato e localização</p>
            <h1 className="page-heading">Converse com a FAMA</h1>
            <p className="lead">
              Conte o que você precisa. Nossa equipe ajuda a encontrar o
              equipamento adequado.
            </p>
            <ul className="contact-list">
              <li>
                <MessageCircle aria-hidden="true" size={22} />
                <div>
                  <span>WhatsApp comercial</span>
                  <a
                    href={buildWhatsAppUrl()}
                    data-event="whatsapp_click"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {site.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li>
                <Phone aria-hidden="true" size={22} />
                <div>
                  <span>Telefone</span>
                  <a href={site.phoneHref}>{site.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <MapPin aria-hidden="true" size={22} />
                <div>
                  <span>Localização</span>
                  <a
                    href={site.maps}
                    data-event="directions_click"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {site.address.street}
                  </a>
                </div>
              </li>
              {socialProfiles.map((profile) => (
                <li key={profile.platform}>
                  <SocialProfileIcon profile={profile} size={22} />
                  <div>
                    <span>{profile.label}</span>
                    <SocialProfileLink profile={profile}>
                      {profile.handle}
                    </SocialProfileLink>
                  </div>
                </li>
              ))}
            </ul>
            <ContactActions />
          </div>
          <div>
            <LocationPanel />
            <p className="contact-location-note">
              Consulte a localização no perfil oficial do Google Maps. Para
              confirmar o horário de atendimento antes de sair, fale com nossa
              equipe.
            </p>
          </div>
        </div>
        <aside className="info-panel contact-help">
          <h2>Tem um equipamento para substituir?</h2>
          <p>
            Se possível, tenha em mãos as informações da placa de identificação
            e explique a aplicação. Você pode compartilhar uma foto diretamente
            na conversa pelo WhatsApp.
          </p>
          <p>
            Também podemos começar a consulta com as informações que você já
            conhece.
          </p>
        </aside>
      </div>
    </section>
  );
}

import Image from "next/image";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { site, socialProfiles } from "@/lib/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SocialProfileLink } from "./social-profile-link";

export function ContactActions() {
  return (
    <div className="contact-actions">
      <a
        className="button button-primary"
        href={buildWhatsAppUrl()}
        data-event="whatsapp_click"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle aria-hidden="true" size={20} /> Falar pelo WhatsApp
      </a>
      <a className="button button-secondary" href={site.phoneHref}>
        <Phone aria-hidden="true" size={19} /> Simular contato
      </a>
      <a
        className="button button-secondary"
        href={site.maps}
        data-event="directions_click"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MapPin aria-hidden="true" size={19} /> Como chegar
      </a>
      <span className="contact-social-links">
        {socialProfiles.map((profile) => (
          <SocialProfileLink
            key={profile.platform}
            className="button button-secondary"
            profile={profile}
            iconSize={19}
          >
            Visitar {profile.label}
          </SocialProfileLink>
        ))}
      </span>
    </div>
  );
}

export function LocationPanel({ angled = false }: { angled?: boolean }) {
  return (
    <div className="location-panel">
      <Image
        className="facade-photo"
        src={
          angled
            ? "/images/fachada-fama-lateral.webp"
            : "/images/fachada-fama-frontal.webp"
        }
        alt={
          angled
            ? "Vista em ângulo da fachada azul da FAMA Eletromotores"
            : "Vista frontal da entrada e dos portões da FAMA Eletromotores"
        }
        width={1600}
        height={900}
        sizes="(max-width: 767px) 100vw, (max-width: 1320px) 50vw, 580px"
        data-source="client"
        data-subject="Fachada da FAMA Eletromotores"
      />
      <div className="location-panel-details">
        <div>
          <h2>{site.name}</h2>
          <p>{site.address.street} · {site.address.district}</p>
          <p>{site.city} · CEP {site.address.postalCode}</p>
        </div>
        <a
          className="button button-secondary"
          href={site.maps}
          data-event="directions_click"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin aria-hidden="true" size={18} /> Ver localização no Google Maps
        </a>
      </div>
    </div>
  );
}

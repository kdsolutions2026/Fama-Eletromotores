import Link from "next/link";
import Image from "next/image";
import {
  CalendarCheck,
  Cog,
  Headset,
  Settings2,
  MessagesSquare,
  MapPin,
  MessageCircle,
  RotateCw,
  Star,
  Wrench,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { site, socialProfiles } from "@/lib/site";
import { ContactActionIcon } from "./contact-action-icon";
import { SocialProfileLink } from "./social-profile-link";

const services = [
  {
    icon: RotateCw,
    title: "Rebobinamento",
    description: "Para motores elétricos e motores de bombas d’água.",
  },
  {
    icon: Cog,
    title: "Atendimento a motorredutores",
    description: "Informe o modelo e o problema que você observou.",
  },
  {
    icon: CalendarCheck,
    title: "Manutenção preventiva",
    description: "Identificação de desgastes antes que causem falhas.",
  },
  {
    icon: Wrench,
    title: "Manutenção corretiva",
    description: "Reparo de falhas para recuperar o funcionamento do equipamento.",
  },
];

export function Services() {
  const quoteUrl = buildWhatsAppUrl(
    "Olá! Vim pela seção de serviços do site da FAMA Eletromotores e gostaria de solicitar um orçamento.",
  );

  return (
    <section
      id="servicos"
      className="section section-muted"
      aria-labelledby="servicos-titulo"
    >
      <div className="container">
        <h2 id="servicos-titulo">Serviços da FAMA</h2>
        <div className="feature-list">
          {services.map(({ icon: Icon, title, description }) => (
            <article className="info-panel" key={title}>
              <Icon size={24} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="services-contact">
          <div>
            <h3>Venda de equipamentos recondicionados</h3>
            <p>Consulte os modelos disponíveis com nossa equipe.</p>
          </div>
          <a
            className="button button-primary"
            href={quoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-event="quote_request"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Solicitar orçamento pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="reviews-section" id="avaliacoes">
      <div className="container reviews-inner">
        <Image
          className="google-symbol"
          src="/images/google-g.png"
          alt=""
          width={42}
          height={42}
          unoptimized
        />
        <div>
          <p className="eyebrow">Avaliações no Google</p>
          <h2>A confiança de quem conhece nosso trabalho</h2>
          <p>
            Conheça as experiências compartilhadas por nossos clientes no perfil
            oficial da FAMA.
          </p>
        </div>
        <div className="review-actions">
          <a
            href={site.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary"
          >
            Confira nossas avaliações no Google
          </a>
          <a
            href={site.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <Star size={16} aria-hidden="true" />
            Deixe sua avaliação
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const items = [
    [
      "Como solicitar um orçamento?",
      "Abra o equipamento no catálogo e clique em “Chamar no WhatsApp”. Nesta demonstração você pode conferir a mensagem de orçamento sem enviá-la.",
    ],
    [
      "Não sei qual motor preciso. O que devo fazer?",
      "Converse com nossa equipe e explique sua necessidade. Se tiver um equipamento, você também pode enviar pelo WhatsApp uma foto da placa de identificação para ajudar na consulta.",
    ],
    [
      "É possível consultar uma potência específica?",
      "Sim. Informe a potência desejada na conversa pelo WhatsApp. Nossa equipe confirma as opções disponíveis.",
    ],
    [
      "O site possui preços dos equipamentos?",
      "Os valores são consultados diretamente com nossa equipe, considerando as características do equipamento solicitado.",
    ],
    [
      "Como saber se um equipamento está disponível?",
      "Entre em contato pelo WhatsApp para confirmar o modelo e a disponibilidade com nossa equipe.",
    ],
  ];
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div>
          <p className="eyebrow">Dúvidas frequentes</p>
          <h2>Podemos ajudar?</h2>
          <p>
            Encontre respostas para começar
            <br className="desktop-only" /> sua consulta com tranquilidade.
          </p>
          <a
            href={buildWhatsAppUrl({ help: true })}
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
            data-event="whatsapp_click"
          >
            <Headset size={19} aria-hidden="true" />
            Falar com nossa equipe
          </a>
        </div>
        <div className="faq-list">
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return (
    <section id="conheca-a-fama" className="section about-preview">
      <div className="container two-column">
        <Image
          className="facade-photo"
          src="/images/fachada-fama-lateral.webp"
          alt="Vista em ângulo da fachada azul da FAMA Eletromotores"
          width={1600}
          height={900}
          sizes="(max-width: 767px) 100vw, (max-width: 1320px) 50vw, 580px"
        />
        <div>
          <p className="eyebrow">Perto de você. Pronta para ajudar.</p>
          <h2>Conheça a FAMA Eletromotores</h2>
          <p>
            A FAMA Eletromotores atua no segmento de motores elétricos, bombas
            d’água e redutores em São José do Rio Preto. Com atendimento
            especializado, nossa equipe auxilia você a identificar o equipamento
            adequado para sua necessidade.
          </p>
          <Link href="/sobre" className="button button-secondary">
            Saiba mais sobre a FAMA
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Benefits() {
  return (
    <div className="benefits-strip container">
      {[
        {
          icon: Headset,
          title: "Atendimento especializado",
          text: "Orientação para escolher com segurança.",
        },
        {
          icon: Settings2,
          title: "Opções para sua aplicação",
          text: "Motores elétricos, bombas d’água e redutores.",
        },
        {
          icon: MessagesSquare,
          title: "Contato direto",
          text: "Converse com a FAMA pelo WhatsApp.",
        },
      ].map(({ icon: Icon, title, text }) => (
        <div key={title}>
          <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FinalContact() {
  return (
    <>
      <section className="final-cta">
        <div className="container">
          <div>
            <p className="eyebrow">Vamos encontrar a solução?</p>
            <h2>
              Seu próximo equipamento
              <br />
              começa com uma conversa.
            </h2>
          </div>
          <a
            href={buildWhatsAppUrl({ help: true })}
            className="button button-white"
            target="_blank"
            rel="noopener noreferrer"
            data-event="quote_request"
          >
            <MessageCircle size={21} aria-hidden="true" />
            Solicitar orçamento personalizado
          </a>
        </div>
      </section>
      <section className="contact-strip">
        <div className="container">
          <div>
            <MapPin size={23} aria-hidden="true" />
            <span>
              <strong>FAMA Eletromotores</strong>
              {site.city}
            </span>
          </div>
          <a
            href={site.maps}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions_click"
          >
            <ContactActionIcon action="directions" />
            Como chegar
          </a>
          <a href={site.phoneHref}>
            <ContactActionIcon action="phone" />
            {site.phoneDisplay}
          </a>
          <span className="contact-social-links">
            {socialProfiles.map((profile) => (
              <SocialProfileLink
                key={profile.platform}
                profile={profile}
                iconSize={24}
              />
            ))}
          </span>
        </div>
      </section>
    </>
  );
}

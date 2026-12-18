import Link from "next/link";
import { Headset, ListChecks, MessagesSquare, Settings2 } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LocationPanel } from "@/components/institutional";
import { pageMetadata } from "@/lib/metadata";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  path: "/sobre",
  title: "Sobre a FAMA Eletromotores",
  description:
    "Conheça a FAMA Eletromotores, em São José do Rio Preto. Motores elétricos, bombas d’água e redutores com consulta personalizada pelo WhatsApp.",
});

const features = [
  {
    icon: Headset,
    title: "Atendimento especializado",
    text: "Converse com a equipe sobre o equipamento e a aplicação que você tem em mente.",
  },
  {
    icon: ListChecks,
    title: "Consulta personalizada",
    text: "Informe as características que conhece. A equipe ajuda a esclarecer os próximos passos.",
  },
  {
    icon: Settings2,
    title: "Diferentes aplicações",
    text: "Consulte motores elétricos, bombas d’água e redutores de acordo com a sua necessidade.",
  },
  {
    icon: MessagesSquare,
    title: "Contato direto",
    text: "A prévia mostra a mensagem de orçamento com o equipamento selecionado.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="section institutional-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "Sobre nós" }]} />
          <div className="two-column">
            <div>
              <p className="eyebrow">Sobre nós</p>
              <h1 className="page-heading">Conheça a FAMA Eletromotores</h1>
              <p className="lead">
                Equipamentos para a sua necessidade. Orientação para escolher.
              </p>
              <p>
                A FAMA Eletromotores atua no segmento de motores elétricos,
                bombas d’água e redutores em São José do Rio Preto. Com
                atendimento especializado, nossa equipe auxilia os clientes na
                identificação dos equipamentos adequados para suas necessidades.
              </p>
              <p>
                Você pode escolher uma categoria no catálogo ou explicar à
                nossa equipe onde pretende utilizar o equipamento. As
                especificações, a disponibilidade e os valores são confirmados
                diretamente com nossa equipe.
              </p>
              <a
                className="button button-primary"
                href={buildWhatsAppUrl({ help: true })}
                data-event="whatsapp_click"
                target="_blank"
                rel="noopener noreferrer"
              >
                Converse com nossa equipe
              </a>
            </div>
            <LocationPanel angled />
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <p className="eyebrow">Da necessidade à consulta</p>
          <h2>Um jeito simples de encontrar seu equipamento</h2>
          <div className="feature-list">
            {features.map(({ icon: Icon, title, text }) => (
              <article className="info-panel" key={title}>
                <Icon aria-hidden="true" size={28} strokeWidth={1.6} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <Link className="button button-secondary" href="/catalogo">
            Encontrar meu equipamento
          </Link>
        </div>
      </section>
    </>
  );
}

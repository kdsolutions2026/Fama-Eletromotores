import { Breadcrumbs } from "@/components/breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/politica-de-privacidade",
  title: "Política de privacidade",
  description:
    "Saiba como as informações de consulta e os contatos com a FAMA Eletromotores são utilizados e conheça os canais para solicitar informações sobre seus dados.",
});

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container privacy-content">
        <Breadcrumbs items={[{ label: "Política de privacidade" }]} />
        <p className="eyebrow">Sua privacidade</p>
        <h1 className="page-heading">Política de privacidade</h1>
        <p className="lead">
          Esta página explica o uso das informações durante a navegação e a
          solicitação de atendimento à FAMA Eletromotores.
        </p>

        <h2>Consulta de equipamentos</h2>
        <p>
          O catálogo permite filtrar e visualizar equipamentos sem criar uma
          conta.
        </p>
        <p>
          Links antigos do catálogo podem incluir um termo de pesquisa. Esse
          termo pode aparecer no endereço da página e no histórico do navegador.
        </p>

        <h2>Simulação de atendimento</h2>
        <p>
          Esta cópia de demonstração exibe a mensagem no navegador. Os botões
          de atendimento não abrem o WhatsApp nem iniciam ligações. Use dados
          fictícios, pois o texto pode permanecer no histórico de navegação.
        </p>

        <h2>Cookies e medição de uso</h2>
        <p>
          As funcionalidades de consulta não exigem cookies de publicidade. Se a
          medição opcional de navegação estiver habilitada, as ferramentas não
          essenciais são ativadas após sua escolha de consentimento. A escolha
          pode ser revista pelo controle de privacidade disponível no site.
        </p>
        <p>
          Eventos de medição, quando autorizados, utilizam informações
          comerciais limitadas, como a categoria consultada e a ação realizada.
          Mensagens completas, telefones e outros dados pessoais informados pelo
          visitante não devem ser enviados a essas ferramentas.
        </p>

        <h2>Links externos</h2>
        <p>
          Os links para Instagram, Facebook e Google Maps abrem
          serviços de outras empresas. Ao acessar esses serviços, consulte suas
          políticas de privacidade e configurações de conta.
        </p>

        <h2>Contato com a empresa</h2>
        <p>
          Para solicitações reais, consulte os canais de atendimento no{" "}
          <a href="https://www.famaeletromotores.com.br/contato" rel="noreferrer">
            site oficial da FAMA
          </a>.
        </p>
      </div>
    </section>
  );
}

# FAMA Eletromotores

[Site oficial](https://www.famaeletromotores.com.br/) · [Catálogo](src/app/catalogo/page.tsx) · [Lógica de busca](src/lib/search.ts) · [Testes](scripts/catalog.test.ts)

Site institucional e catálogo de equipamentos da FAMA Eletromotores, em São José do Rio Preto, SP. O visitante seleciona uma categoria e prepara uma consulta de orçamento para a equipe comercial. O catálogo cobre motores trifásicos, motores monofásicos, bombas d’água e redutores.

**Esta versão é uma demonstração.** Os botões de WhatsApp mostram a mensagem no próprio navegador e os de telefone simulam o atendimento. O catálogo apresenta tipos de equipamento e orientações de compra. Preços e disponibilidade dependem de confirmação comercial.

## Testar uma consulta

Use Node.js 26 e npm. Na raiz do repositório, execute os comandos abaixo.

```sh
npm ci
npm run dev
```

1. Abra o [catálogo local](http://127.0.0.1:3000/catalogo) e alterne entre os quatro filtros.
2. Acesse a [consulta por motor trifásico de 5 CV e 380 V](http://127.0.0.1:3000/catalogo?q=motor%20trif%C3%A1sico%205%20CV%20380V). O parâmetro `q` permite reproduzir uma busca pelo endereço da página.
3. Clique em **Chamar no WhatsApp** no cartão do equipamento. A nova aba exibe a categoria e o termo consultado, sem enviar uma mensagem à empresa.

Para testar o tratamento de termos ambíguos, experimente [motor 5 CV](http://127.0.0.1:3000/catalogo?q=motor%205%20CV). A consulta preserva as alternativas para o visitante escolher a quantidade de fases.

## Por onde começar a leitura

| Arquivo | O que observar |
| --- | --- |
| [search.ts](src/lib/search.ts) | Normaliza acentos, variações de grafia e unidades. Reconhece especificações como potência, tensão, rotação e vazão. |
| [catalog.ts](src/lib/catalog.ts) | Define as categorias, os tipos em TypeScript e os campos técnicos das consultas. |
| [Página de categoria](src/app/catalogo/%5Bcategoria%5D/page.tsx) | Usa a rota dinâmica do Next.js para apresentar orientações sobre o equipamento e manter o contexto da busca. |
| [whatsapp.ts](src/lib/whatsapp.ts) | Monta o texto conforme o tipo de equipamento e evita levar informações incompatíveis de uma categoria para outra. |
| [Prévia do orçamento](src/app/demonstracao/page.tsx) | Lê a mensagem do fragmento da URL e a exibe como texto no navegador. |
| [Analytics](src/components/analytics.tsx) | Condiciona a medição opcional à configuração de um identificador e ao consentimento do visitante. |

A aplicação usa Next.js 16 com App Router, React 19, TypeScript, Tailwind CSS e Lucide. O projeto inclui metadados por página, dados estruturados, sitemap e imagens otimizadas.

## Verificação local

| Comando | Finalidade |
| --- | --- |
| `npm test` | Executa 16 testes de busca, regras do catálogo, composição das mensagens e isolamento da prévia. |
| `npm run typecheck` | Verifica os tipos com TypeScript. |
| `npm run build` | Compila a aplicação e gera as páginas estáticas. O carregamento das fontes pode exigir acesso à internet. |
| `npm start` | Inicia a versão compilada em [127.0.0.1:3000](http://127.0.0.1:3000/). |

## Configuração da demonstração

O projeto funciona sem credenciais. O [arquivo de exemplo](.env.example) lista as variáveis opcionais. O Analytics e a verificação do Search Console ficam sem identificadores por padrão.

Use termos fictícios nas consultas. O texto pode ficar no histórico do navegador. Os links de mapas, redes sociais, referências de fabricantes e site oficial levam a serviços externos reais.

A [configuração do repositório](vercel.json) desativa deploys automáticos por Git. A versão que atende o domínio oficial é administrada separadamente.

Desenvolvimento por [KD-Solutions](https://kdsolutionsweb.com.br/).

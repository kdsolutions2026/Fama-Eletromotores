# FAMA Eletromotores

[Site oficial](https://www.famaeletromotores.com.br/) · [Catálogo](src/app/catalogo/page.tsx) · [Busca em TypeScript](src/lib/search.ts) · [Testes](scripts/catalog.test.ts)

Catálogo industrial de motores monofásicos e trifásicos, bombas d’água e redutores. O visitante pode escrever o que já sabe sobre o equipamento, conferir a categoria e preparar uma consulta para a equipe comercial.

> **Demonstração pública.** Os botões de WhatsApp abrem uma prévia da mensagem no navegador. Os de telefone simulam o atendimento. Preços, estoque e disponibilidade dependem de confirmação comercial.

## Da busca ao orçamento

Uma busca por `motor 5 CV 220V` informa potência e tensão, mas não diz quantas fases o motor tem. O catálogo conserva os dados reconhecidos e deixa essa escolha com o visitante. A [suíte de testes](scripts/catalog.test.ts) cobre também abreviações, erros de digitação e unidades de medida.

| Consulta | Resultado esperado |
| --- | --- |
| `motor trifásico 5 CV 380V` | Identifica um motor trifásico, com potência de 5 CV e tensão de 380 V. |
| `motor 5 CV 220V` | Reconhece os dados técnicos e mantém a categoria em aberto. |
| `motor trifazico weg` | Reconhece a categoria trifásica apesar da grafia. |
| `bomba de água 2 CV` | Seleciona a categoria de bombas d’água. |

Ao trocar de categoria, o [gerador da mensagem](src/lib/whatsapp.ts) evita transferir especificações incompatíveis. Por exemplo, uma marca informada para o motor não é atribuída automaticamente à bomba.

## Rodar a demonstração

Use **Node.js 26** e npm, conforme o [package.json](package.json). Na raiz do repositório, execute os comandos abaixo.

```sh
npm ci
npm run dev
```

1. Abra o [catálogo local](http://127.0.0.1:3000/catalogo) e alterne entre as quatro categorias.
2. Compare a [busca com número de fases](http://127.0.0.1:3000/catalogo?q=motor%20trif%C3%A1sico%205%20CV%20380V) com a [busca ambígua](http://127.0.0.1:3000/catalogo?q=motor%205%20CV%20220V). O parâmetro `q` permite repetir a consulta.
3. Escolha **Chamar no WhatsApp** no cartão do equipamento. Confira a categoria e o texto pesquisado na nova aba. A demonstração não envia a consulta à empresa.

Use dados fictícios. A consulta pode permanecer no histórico do navegador. Links de mapas, redes sociais, fabricantes e do site oficial levam a serviços reais.

## Arquitetura

A aplicação usa Next.js 16 com App Router, React 19, TypeScript, Tailwind CSS e Lucide.

| Onde olhar | Responsabilidade |
| --- | --- |
| [search.ts](src/lib/search.ts) | Normalizar o texto e extrair potência, tensão, rotação e vazão. |
| [catalog.ts](src/lib/catalog.ts) | Definir as categorias e os campos técnicos disponíveis em cada consulta. |
| [Página de categoria](src/app/catalogo/%5Bcategoria%5D/page.tsx) | Preservar o contexto da busca ao abrir uma rota dinâmica do catálogo. |
| [Prévia do orçamento](src/app/demonstracao/page.tsx) | Ler a mensagem do fragmento da URL e exibi-la como texto no navegador. |
| [Analytics](src/components/analytics.tsx) | Condicionar a medição ao identificador configurado e ao consentimento do visitante. |

## Verificação local

| Comando | O que verificar |
| --- | --- |
| `npm test` | Os 16 testes cobrem busca, regras do catálogo, mensagens e isolamento da prévia. |
| `npm run typecheck` | O TypeScript verifica os tipos sem gerar arquivos de saída. |
| `npm run build` | O Next.js compila a aplicação e gera as páginas estáticas. As fontes podem exigir internet. |
| `npm start` | Abre a versão compilada em [127.0.0.1:3000](http://127.0.0.1:3000/). |

## Configuração e publicação

A demonstração funciona sem credenciais. O [arquivo de exemplo](.env.example) lista as variáveis opcionais para Analytics e Search Console. O [vercel.json](vercel.json) desativa deploys automáticos por Git. A equipe administra a versão do domínio oficial separadamente.

Desenvolvimento por [KD Solutions](https://kdsolutionsweb.com.br/).

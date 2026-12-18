import type { CategorySlug } from "./catalog";

interface TechnicalSource {
  label: string;
  href: string;
}

interface CategoryDetails {
  operation: string;
  applications?: {
    title: string;
    description: string;
    source: TechnicalSource;
  };
  specifications: { label: string; description: string }[];
  quoteTip: string;
  selectionSource: TechnicalSource;
}

const wegMotorGuide = {
  label: "Consultar o guia de especificação da WEG",
  href: "https://static.weg.net/medias/downloadcenter/h32/hc5/WEG-motores-eletricos-guia-de-especificacao-50032749-brochure-portuguese-web.pdf",
};

export const categoryDetails: Record<CategorySlug, CategoryDetails> = {
  "motores-trifasicos": {
    operation:
      "As três fases da alimentação criam um campo magnético girante dentro do motor. Esse campo induz corrente no rotor, fazendo o eixo girar e transmitir movimento à máquina.",
    specifications: [
      {
        label: "Potência (CV ou kW)",
        description: "Considere a potência que a máquina exige no eixo.",
      },
      {
        label: "Tensão e frequência",
        description:
          "Compare os dados da placa com a rede trifásica disponível.",
      },
      {
        label: "Rotação e polos",
        description:
          "A 60 Hz, a rotação síncrona é de 3.600 rpm com dois polos e de 1.800 rpm com quatro. O eixo do motor de indução gira um pouco mais devagar sob carga. Confira a rotação nominal na placa.",
      },
      {
        label: "Montagem e proteção",
        description:
          "Confira as dimensões do eixo, a fixação por pés ou flange e o grau de proteção IP adequado ao ambiente.",
      },
    ],
    quoteTip:
      "Se for trocar um motor, envie uma foto legível da placa pelo WhatsApp e diga qual máquina ele aciona.",
    selectionSource: wegMotorGuide,
  },
  "motores-monofasicos": {
    operation:
      "Em muitos motores de indução monofásicos, um enrolamento auxiliar ajuda o eixo a começar a girar. Conforme o projeto, o motor pode ter um capacitor de partida, um capacitor permanente ou os dois.",
    applications: {
      title: "Bombas, ventiladores e compressores",
      description:
        "O esforço para começar a girar varia de uma máquina para outra. Um compressor que parte sob carga, por exemplo, pode exigir mais torque na partida do que um ventilador.",
      source: {
        label: "Ver tipos de motores monofásicos no artigo da WEG",
        href: "https://static.weg.net/medias/downloadcenter/h95/hea/WEG-rendimento-nos-motores-monofasicos-001-article-portuguese-web.pdf#page=2",
      },
    },
    specifications: [
      {
        label: "Tensão e frequência",
        description:
          "Compare a alimentação disponível com os valores da placa. Há versões em 127 V e em 220 V, conforme o modelo.",
      },
      {
        label: "Potência e rotação",
        description:
          "Confira a potência em CV ou kW e a rotação nominal em rpm que a máquina exige.",
      },
      {
        label: "Partida",
        description:
          "Informe se a máquina parte sob carga ou liga muitas vezes ao longo do dia. Isso ajuda a definir o motor adequado para o esforço e o regime de trabalho.",
      },
      {
        label: "Eixo e fixação",
        description:
          "Na reposição, compare as medidas do eixo e a fixação por pés ou flange com as do motor original.",
      },
    ],
    quoteTip:
      "Se for trocar um motor, envie uma foto da placa e da fixação pelo WhatsApp e diga qual máquina ele aciona.",
    selectionSource: wegMotorGuide,
  },
  "bombas-dagua": {
    operation:
      "Nas bombas centrífugas, o motor gira um rotor com pás que transfere energia à água. Assim, a bomba cria a pressão necessária para movimentá-la pela tubulação.",
    applications: {
      title: "Bombas de superfície e submersíveis",
      description:
        "As bombas de superfície ficam fora da água e são usadas, por exemplo, para abastecer reservatórios ou alimentar sistemas de irrigação. As submersíveis trabalham imersas, com versões para captação em poços ou drenagem, conforme o modelo.",
      source: {
        label: "Ver tipos e aplicações na Schneider Motobombas",
        href: "https://schneider.ind.br/mais/not%C3%ADcias-e-eventos/not%C3%ADcias/2025/01/motobombas-para-agricultura-solu%C3%A7%C3%B5es-para-irriga%C3%A7%C3%A3o-eficiente/",
      },
    },
    specifications: [
      {
        label: "Vazão",
        description:
          "É o volume de água que precisa passar por minuto ou por hora, geralmente informado em L/min ou m³/h.",
      },
      {
        label: "Altura manométrica",
        description:
          "Em metros de coluna d’água (mca), reúne o desnível, as perdas na tubulação e a pressão necessária na saída.",
      },
      {
        label: "Curva da bomba",
        description:
          "Mostra quanto o modelo consegue entregar na altura manométrica da instalação. Compare vazão e altura no mesmo ponto da curva.",
      },
      {
        label: "Água e instalação",
        description:
          "Informe se a água contém areia ou outros sólidos, de onde será captada e qual alimentação elétrica está disponível.",
      },
    ],
    quoteTip:
      "Para começar pelo WhatsApp, diga de onde a água sai, aonde ela precisa chegar e qual é o comprimento aproximado da tubulação.",
    selectionSource: {
      label: "Ver como dimensionar uma bomba na Grundfos",
      href: "https://api.grundfos.com/literature/Grundfosliterature-1191140.pdf#page=19",
    },
  },
  redutores: {
    operation:
      "O redutor transmite o movimento do motor à máquina. As engrenagens reduzem a rotação e aumentam o torque disponível na saída, dentro dos limites do conjunto e considerando as perdas mecânicas.",
    applications: {
      title: "Esteiras transportadoras e misturadores",
      description:
        "Redutores são usados quando a máquina precisa girar mais devagar que o motor. Entre os tipos estão os de engrenagens helicoidais e os de coroa e rosca sem-fim. Quando motor e redutor formam um conjunto, ele é chamado de motorredutor.",
      source: {
        label: "Ver aplicações de motorredutores na WEG-CESTARI",
        href: "https://static.weg.net/medias/downloadcenter/haa/h15/WEG-CESTARI-motorredutor-WCG20-50111528-portuguese-web.pdf#page=6",
      },
    },
    specifications: [
      {
        label: "Relação de redução",
        description:
          "É a razão entre as rotações de entrada e de saída. Com uma relação efetiva de 20 para 1, 1.750 rpm na entrada resultam em 87,5 rpm na saída.",
      },
      {
        label: "Torque de saída",
        description:
          "Verifique em N·m o torque necessário para movimentar a máquina e o limite que o redutor suporta.",
      },
      {
        label: "Regime de trabalho",
        description:
          "Informe as horas de uso, as partidas e os choques de carga. Esses dados influenciam o fator de serviço usado na seleção.",
      },
      {
        label: "Montagem e eixos",
        description:
          "Confira a posição de trabalho, as dimensões dos eixos e como o redutor será fixado e acoplado à máquina.",
      },
    ],
    quoteTip:
      "Envie pelo WhatsApp uma foto da placa do redutor ou informe qual máquina será acionada, a rotação do motor e a rotação desejada na saída.",
    selectionSource: {
      label: "Consultar a seleção de redutores na WEG-CESTARI",
      href: "https://static.weg.net/medias/downloadcenter/hce/h64/WEG-CESTARI-motorredutor-magma-m-50111634-portuguese-web.pdf#page=14",
    },
  },
};

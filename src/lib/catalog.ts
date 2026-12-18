export const categorySlugs = [
  "motores-trifasicos",
  "motores-monofasicos",
  "bombas-dagua",
  "redutores",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];
export type Specs = Record<string, string>;

export interface SpecificationField {
  key: string;
  label: string;
  options?: string[];
  placeholder?: string;
  advanced?: boolean;
}

export interface Category {
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  alt: string;
  fields: SpecificationField[];
}

const powerCv: SpecificationField = {
  key: "powerCv",
  label: "Potência (CV)",
  placeholder: "Selecione ou digite a potência",
  options: [
    "0,5 CV",
    "0,75 CV",
    "1 CV",
    "1,5 CV",
    "2 CV",
    "3 CV",
    "5 CV",
    "7,5 CV",
    "10 CV",
    "15 CV",
    "20 CV",
    "25 CV",
    "30 CV",
    "40 CV",
    "50 CV",
    "60 CV",
    "75 CV",
    "100 CV",
  ],
};
const powerKw: SpecificationField = {
  key: "powerKw",
  label: "Potência (kW)",
  placeholder: "Ex.: 3,7 kW",
  advanced: true,
};
const voltage: SpecificationField = {
  key: "voltage",
  label: "Tensão elétrica",
  options: ["127 V", "220 V", "380 V", "440 V"],
  placeholder: "Selecione ou digite a tensão",
};
const rpm: SpecificationField = {
  key: "rpm",
  label: "Rotação (RPM)",
  options: [
    "900 RPM",
    "1.200 RPM",
    "1.750 RPM",
    "1.800 RPM",
    "3.450 RPM",
    "3.600 RPM",
  ],
  placeholder: "Selecione ou digite a rotação",
};
const application: SpecificationField = {
  key: "application",
  label: "Aplicação",
  placeholder: "Onde o equipamento será utilizado?",
};
const mounting: SpecificationField = {
  key: "mounting",
  label: "Tipo de montagem",
  options: ["Com pés", "Com flange", "Pés e flange"],
  placeholder: "Ex.: com pés ou com flange",
  advanced: true,
};
const notes: SpecificationField = {
  key: "notes",
  label: "Outras especificações",
  placeholder: "Informe o que mais souber sobre o equipamento",
  advanced: true,
};

// Opções de consulta. Não representam modelos cadastrados ou disponibilidade.
export const categories: Category[] = [
  {
    slug: "motores-trifasicos",
    title: "Motores trifásicos WEG",
    shortTitle: "Motor trifásico WEG",
    description:
      "Motores de indução com alimentação trifásica para acionar bombas, ventiladores, compressores e outras máquinas.",
    image: "/images/motor-trifasico.webp",
    alt: "Imagem de referência de motor elétrico trifásico WEG",
    fields: [
      powerCv,
      voltage,
      rpm,
      application,
      powerKw,
      { key: "brand", label: "Marca", options: ["WEG"], advanced: true },
      {
        key: "phases",
        label: "Número de fases",
        options: ["3 fases"],
        advanced: true,
      },
      {
        key: "poles",
        label: "Número de polos",
        options: ["2 polos", "4 polos", "6 polos", "8 polos"],
        advanced: true,
      },
      {
        key: "frequency",
        label: "Frequência",
        options: ["50 Hz", "60 Hz"],
        advanced: true,
      },
      {
        key: "frame",
        label: "Carcaça",
        placeholder: "Ex.: 90S",
        advanced: true,
      },
      { ...mounting, label: "Forma construtiva" },
      {
        key: "protection",
        label: "Grau de proteção",
        placeholder: "Ex.: IP55",
        advanced: true,
      },
      notes,
    ],
  },
  {
    slug: "motores-monofasicos",
    title: "Motores monofásicos",
    shortTitle: "Motor monofásico",
    description:
      "Motores para alimentação monofásica, usados em equipamentos como bombas, ventiladores e compressores.",
    image: "/images/motor-monofasico.webp",
    alt: "Imagem de referência de motor elétrico monofásico",
    fields: [
      powerCv,
      { ...voltage, options: ["127 V", "220 V", "127/220 V"] },
      rpm,
      application,
      powerKw,
      {
        key: "phases",
        label: "Número de fases",
        options: ["1 fase"],
        advanced: true,
      },
      mounting,
      notes,
    ],
  },
  {
    slug: "bombas-dagua",
    title: "Bombas d’água",
    shortTitle: "Bomba d’água",
    description:
      "Motobombas para abastecimento, transferência de água e irrigação, escolhidas conforme a vazão e a pressão necessárias.",
    image: "/images/bomba-dagua.webp",
    alt: "Imagem de referência de conjunto de bombeamento de água",
    fields: [
      {
        key: "pumpType",
        label: "Tipo de bomba",
        options: ["Centrífuga", "Submersa", "Periférica", "Autoaspirante"],
        placeholder: "Selecione ou descreva o tipo",
      },
      powerCv,
      voltage,
      application,
      {
        key: "flow",
        label: "Vazão desejada",
        placeholder: "Ex.: 5 m³/h ou 80 litros/minuto",
      },
      {
        key: "head",
        label: "Altura manométrica",
        placeholder: "Ex.: 25 mca",
        advanced: true,
      },
      powerKw,
      {
        key: "phases",
        label: "Número de fases",
        options: ["1 fase", "3 fases"],
        advanced: true,
      },
      notes,
    ],
  },
  {
    slug: "redutores",
    title: "Redutores",
    shortTitle: "Redutor",
    description:
      "Redutores de velocidade para acionar máquinas que precisam de menor rotação e maior torque na saída.",
    image: "/images/redutor.webp",
    alt: "Imagem de referência de redutores e motorredutores industriais",
    fields: [
      {
        key: "reducerType",
        label: "Tipo de redutor",
        placeholder: "Ex.: rosca sem-fim ou helicoidal",
      },
      { key: "ratio", label: "Relação de redução", placeholder: "Ex.: 1:30" },
      { ...powerCv, label: "Potência do motor (CV)" },
      application,
      {
        key: "inputRpm",
        label: "Rotação de entrada",
        placeholder: "Ex.: 1.750 RPM",
        advanced: true,
      },
      {
        key: "outputRpm",
        label: "Rotação de saída",
        placeholder: "Ex.: 60 RPM",
        advanced: true,
      },
      {
        key: "torque",
        label: "Torque",
        placeholder: "Ex.: 150 Nm",
        advanced: true,
      },
      powerKw,
      mounting,
      notes,
    ],
  },
];

export function getCategory(slug: string | undefined): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export const specificationLabels: Record<string, string> = {
  ...Object.fromEntries(
    categories.flatMap((category) =>
      category.fields.map((field) => [field.key, field.label]),
    ),
  ),
  powerCv: "Potência desejada (CV)",
  powerKw: "Potência desejada (kW)",
};

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  brand?: string;
  model?: string;
  powerCv?: number;
  powerKw?: number;
  voltage?: string;
  phases?: number;
  rpm?: number;
  specifications?: Specs;
  images: string[];
  published: boolean;
  availability?: "available" | "on-request" | "unavailable";
}

// Adicione aqui apenas modelos e informações efetivamente confirmados pela FAMA.
export const products: Product[] = [];

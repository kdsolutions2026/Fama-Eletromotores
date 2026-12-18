import {
  getCategory,
  specificationLabels,
  type CategorySlug,
  type Specs,
} from "./catalog";

// O fragmento mantém o conteúdo da mensagem no navegador.
export const PREVIEW_PATH = "/demonstracao";

export interface WhatsAppRequest {
  category?: CategorySlug;
  specs?: Specs;
  query?: string;
  help?: boolean;
}

const introductions: Record<CategorySlug, string> = {
  "motores-trifasicos":
    "gostaria de solicitar um orçamento de um motor trifásico WEG.",
  "motores-monofasicos": "gostaria de consultar um motor monofásico.",
  "bombas-dagua": "gostaria de solicitar informações sobre uma bomba d’água.",
  redutores: "gostaria de consultar um redutor.",
};

const essentialFields: Record<CategorySlug, string[]> = {
  "motores-trifasicos": ["powerCv", "voltage", "rpm", "application", "notes"],
  "motores-monofasicos": ["powerCv", "voltage", "rpm", "application"],
  "bombas-dagua": ["powerCv", "voltage", "flow", "application"],
  redutores: [
    "ratio",
    "inputRpm",
    "outputRpm",
    "powerCv",
    "application",
    "notes",
  ],
};

function cleanValue(value: string): string {
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, 500);
}

export function buildWhatsAppMessage({
  category,
  specs,
  query,
  help = false,
}: WhatsAppRequest = {}): string {
  const selectedCategory = getCategory(category);
  const introduction = selectedCategory
    ? introductions[selectedCategory.slug]
    : "gostaria de solicitar um orçamento e receber orientação sobre um equipamento.";
  const lines = [
    `Olá! Vim pelo site da FAMA Eletromotores e ${introduction}`,
    "",
  ];
  if (selectedCategory)
    lines.push(`Equipamento: ${selectedCategory.shortTitle}`);
  if (query?.trim()) lines.push(`Minha pesquisa: ${cleanValue(query)}`);
  if (help)
    lines.push(
      "Não conheço as especificações. Preciso de ajuda para escolher.",
    );

  const includedKeys = new Set(
    selectedCategory && specs ? essentialFields[selectedCategory.slug] : [],
  );
  Object.entries(specs ?? {}).forEach(([key, value]) => {
    const permittedBrand = key !== "brand" || category === "motores-trifasicos";
    const requestedPhases =
      key === "phases"
        ? value.trim().match(/^([13])(?:\s*fases?)?$/i)?.[1]
        : undefined;
    const monoMismatch =
      category === "motores-monofasicos" && requestedPhases === "3";
    const triMismatch =
      category === "motores-trifasicos" && requestedPhases === "1";
    if (
      specificationLabels[key] &&
      value.trim() &&
      permittedBrand &&
      !monoMismatch &&
      !triMismatch
    )
      includedKeys.add(key);
  });
  if (includedKeys.size) lines.push("");
  for (const key of includedKeys) {
    lines.push(
      `${specificationLabels[key]}: ${cleanValue(specs?.[key] ?? "") || "Não sei informar"}`,
    );
  }
  lines.push(
    "",
    "Gostaria de consultar as opções disponíveis, a configuração adequada e o valor. Poderiam me ajudar?",
  );
  return lines.join("\n");
}

export function buildWhatsAppUrl(request: WhatsAppRequest | string = {}): string {
  const message = typeof request === "string" ? request : buildWhatsAppMessage(request);
  return `${PREVIEW_PATH}#text=${encodeURIComponent(message)}`;
}

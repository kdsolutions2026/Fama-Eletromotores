import { categories, type CategorySlug, type Specs } from "./catalog";

export interface SearchResult {
  query: string;
  category?: CategorySlug;
  specs: Specs;
  recognized: boolean;
  isMotorSearch: boolean;
  suggestions: string[];
}

export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistance(left: string, right: string): number {
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  let beforePrevious = previous;
  for (let row = 1; row <= left.length; row++) {
    const current = [row];
    for (let column = 1; column <= right.length; column++) {
      current[column] = Math.min(
        current[column - 1] + 1,
        previous[column] + 1,
        previous[column - 1] + Number(left[row - 1] !== right[column - 1]),
      );
      if (
        row > 1 &&
        column > 1 &&
        left[row - 1] === right[column - 2] &&
        left[row - 2] === right[column - 1]
      ) {
        current[column] = Math.min(
          current[column],
          beforePrevious[column - 2] + 1,
        );
      }
    }
    beforePrevious = previous;
    previous = current;
  }
  return previous[right.length];
}

function containsWord(words: string[], choices: string[]): boolean {
  return words.some((word) =>
    choices.some(
      (choice) =>
        word === choice ||
        (word.length >= 4 &&
          Math.abs(word.length - choice.length) <= 2 &&
          editDistance(word, choice) <= (choice.length >= 7 ? 2 : 1)),
    ),
  );
}

function decimal(value: string): string {
  const normalized = value.includes(",")
    ? value.replace(/\./g, "").replace(",", ".")
    : value;
  return String(Number(normalized)).replace(".", ",");
}

function rotation(value: string): string {
  const number = Number(
    value.replace(/\.(?=\d{3}(?:\D|$))/g, "").replace(",", "."),
  );
  return `${number.toLocaleString("pt-BR")} RPM`;
}

function directionalRotation(
  value: string,
  direction: "entrada" | "saida",
): string | undefined {
  const number = "(\\d+(?:[.,]\\d+)*)";
  const before = new RegExp(
    `\\b${direction}\\s*[:=]?\\s*(?:de\\s*|a\\s*)?${number}\\s*rpm\\b`,
  );
  const after = new RegExp(`\\b${number}\\s*rpm\\s*(?:de\\s*)?${direction}\\b`);
  const match = value.match(before) ?? value.match(after);
  return match ? rotation(match[1]) : undefined;
}

export function parseSearch(value: string): SearchResult {
  const query = value.trim().slice(0, 500);
  const normalized = normalizeSearch(query);
  const words: string[] = normalized.match(/[a-z]+/g) ?? [];
  const specs: Specs = {};
  let category: CategorySlug | undefined;

  if (
    containsWord(words, [
      "bomba",
      "bombas",
      "bombeamento",
      "motobomba",
      "motobombas",
    ])
  )
    category = "bombas-dagua";
  else if (
    containsWord(words, [
      "redutor",
      "redutores",
      "motorredutor",
      "motorredutores",
    ])
  )
    category = "redutores";
  else if (
    containsWord(words, ["monofasico", "monofasicos", "monofasica"]) ||
    /\b1\s*fases?\b/.test(normalized)
  )
    category = "motores-monofasicos";
  else if (
    containsWord(words, ["trifasico", "trifasicos", "trifasica"]) ||
    /\b3\s*fases?\b/.test(normalized) ||
    words.includes("weg")
  )
    category = "motores-trifasicos";

  const cv = normalized.match(/\b(\d+(?:[.,]\d+)?)\s*(?:cv|cvs|cavalos?|hp)\b/);
  const kw = normalized.match(
    /\b(\d+(?:[.,]\d+)?)\s*(?:kw|quilowatts?|kilowatts?)\b/,
  );
  const voltage =
    normalized.match(
      /\b(\d{2,4}(?:\s*\/\s*\d{2,4})*)\s*(?:v|volts?|voltagem)\b/,
    ) ??
    normalized.match(
      /\b(?:tensao(?:\s+eletrica)?|voltagem)\s*[:=]?\s*(?:de\s*)?(\d{2,4})\b/,
    );
  const rpm = normalized.match(
    /\b(\d+(?:[.,]\d+)*)\s*(?:rpm|rotacao|rotacoes)(?:\s*por\s*minuto)?\b/,
  );
  const phases = normalized.match(/\b([13])\s*fases?\b/);
  const poles = normalized.match(/\b([2468])\s*polos?\b/);
  const frequency = normalized.match(/\b(\d{2,3}(?:[.,]\d+)?)\s*hz\b/);
  const protection = normalized.match(/\bip\s*(\d{2,3})\b/);

  if (cv) specs.powerCv = `${decimal(cv[1])} CV`;
  if (kw) specs.powerKw = `${decimal(kw[1])} kW`;
  if (voltage) specs.voltage = `${voltage[1].replace(/\s/g, "")} V`;
  if (rpm) specs.rpm = rotation(rpm[1]);
  if (phases)
    specs.phases = `${phases[1]} ${phases[1] === "1" ? "fase" : "fases"}`;
  if (poles) specs.poles = `${poles[1]} polos`;
  if (frequency) specs.frequency = `${decimal(frequency[1])} Hz`;
  if (protection) specs.protection = `IP${protection[1]}`;
  if (category === "motores-trifasicos" && words.includes("weg"))
    specs.brand = "WEG";

  if (category === "bombas-dagua") {
    const flow = normalized.match(
      /\b(\d+(?:[.,]\d+)?)\s*(m(?:3|³)\s*\/\s*h|l\s*\/\s*min|litros?\s*(?:por\s*|\/\s*)minuto)\b/,
    );
    const head = normalized.match(/\b(\d+(?:[.,]\d+)?)\s*mca\b/);
    const pumpType = [
      "centrifuga",
      "submersa",
      "periferica",
      "autoaspirante",
    ].find((type) => containsWord(words, [type]));
    if (flow) specs.flow = `${decimal(flow[1])} ${flow[2].replace(/\s/g, "")}`;
    if (head) specs.head = `${decimal(head[1])} mca`;
    if (pumpType)
      specs.pumpType = (
        {
          centrifuga: "Centrífuga",
          submersa: "Submersa",
          periferica: "Periférica",
          autoaspirante: "Autoaspirante",
        } as Record<string, string>
      )[pumpType];
  }

  if (category === "redutores") {
    const ratio = normalized.match(
      /\b(\d+(?:[.,]\d+)?)\s*:\s*(\d+(?:[.,]\d+)?)\b/,
    );
    const torque = normalized.match(/\b(\d+(?:[.,]\d+)?)\s*n\s*[.·]?\s*m\b/);
    const inputRpm = directionalRotation(normalized, "entrada");
    const outputRpm = directionalRotation(normalized, "saida");
    if (ratio) specs.ratio = `${decimal(ratio[1])}:${decimal(ratio[2])}`;
    if (torque) specs.torque = `${decimal(torque[1])} Nm`;
    if (inputRpm) specs.inputRpm = inputRpm;
    if (outputRpm) specs.outputRpm = outputRpm;
    if (inputRpm || outputRpm) delete specs.rpm;
  }

  const isMotorSearch = containsWord(words, ["motor", "motores"]);
  const recognized = Boolean(category || Object.keys(specs).length || isMotorSearch);
  const suggestions = category
    ? [
        `${categories.find((item) => item.slug === category)?.shortTitle} ${specs.powerCv ?? "5 CV"}`,
        `${categories.find((item) => item.slug === category)?.shortTitle} ${specs.voltage ?? "220 V"}`,
      ]
    : [
        "Motor trifásico WEG 5 CV 380 V",
        "Motor monofásico 2 CV 220 V",
        "Bomba d’água 2 CV",
        "Redutor industrial",
      ];

  return { query, category, specs, recognized, isMotorSearch, suggestions };
}

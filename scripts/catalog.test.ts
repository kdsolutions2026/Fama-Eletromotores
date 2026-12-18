import assert from "node:assert/strict";
import { test } from "node:test";
import { categories, products } from "../src/lib/catalog";
import { parseSearch } from "../src/lib/search";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  PREVIEW_PATH,
} from "../src/lib/whatsapp";

test("pesquisa por categoria, potência e tensão preenche apenas a configuração desejada", () => {
  const result = parseSearch("  MOTOR   TRIFÁSICO 5 CV 380V  ");
  assert.equal(result.category, "motores-trifasicos");
  assert.deepEqual(result.specs, { powerCv: "5 CV", voltage: "380 V" });
  assert.equal(result.recognized, true);
  assert.deepEqual(products, []);
});

test("reconhece cavalos, decimais, plural, fases, volts e milhares em RPM", () => {
  assert.equal(
    parseSearch("Motores 7,5 cavalos 3 fases 380 volts 1.750 RPM").specs
      .powerCv,
    "7,5 CV",
  );
  assert.equal(parseSearch("motor 7.5 CV").specs.powerCv, "7,5 CV");
  assert.equal(
    parseSearch("motor 3 fases 380 volts").category,
    "motores-trifasicos",
  );
  assert.equal(parseSearch("Motor 220 volts").specs.voltage, "220 V");
  assert.equal(parseSearch("Motor de 1750 RPM").specs.rpm, "1.750 RPM");
  assert.equal(parseSearch("motor de 1.750 RPM").specs.rpm, "1.750 RPM");
  assert.equal(parseSearch("motor 0,75 CV").specs.powerCv, "0,75 CV");
  assert.equal(parseSearch("motor 3,7 kW").specs.powerKw, "3,7 kW");
});

test("tolera erros pequenos e identifica quatro categorias", () => {
  assert.equal(
    parseSearch("motor trifazico weg").category,
    "motores-trifasicos",
  );
  assert.equal(
    parseSearch("motor monfasico 2 CV").category,
    "motores-monofasicos",
  );
  assert.equal(parseSearch("bomba de água 2 CV").category, "bombas-dagua");
  assert.equal(parseSearch("bombas d'agua").category, "bombas-dagua");
  assert.equal(parseSearch("redutores industriais").category, "redutores");
});

test("buscas ambíguas preservam dados sem pressupor fases ou marca", () => {
  const result = parseSearch("motor 5 CV 220V");
  assert.equal(result.category, undefined);
  assert.equal(result.specs.phases, undefined);
  assert.equal(result.specs.brand, undefined);
  assert.equal(result.recognized, true);
  assert.equal(parseSearch("bomba WEG").specs.brand, undefined);
});

test("busca desconhecida conserva o termo e oferece sugestões", () => {
  const result = parseSearch("equipamento de uso especial xyz");
  assert.equal(result.recognized, false);
  assert.equal(result.query, "equipamento de uso especial xyz");
  assert.ok(result.suggestions.length >= 4);
  assert.equal(parseSearch("").recognized, false);
});

test("especificações de bombeamento e redutores são extraídas", () => {
  const pump = parseSearch("bomba centrífuga 5 m3/h 25 mca");
  assert.equal(pump.specs.flow, "5 m3/h");
  assert.equal(pump.specs.head, "25 mca");
  assert.equal(pump.specs.pumpType, "Centrífuga");
  const reducer = parseSearch(
    "redutor 1:30 150 Nm entrada 1750 RPM saída 60 RPM",
  );
  assert.equal(reducer.specs.ratio, "1:30");
  assert.equal(reducer.specs.inputRpm, "1.750 RPM");
  assert.equal(reducer.specs.outputRpm, "60 RPM");
  assert.equal(reducer.specs.rpm, undefined);
});

test("links WhatsApp codificam dados completos e campos opcionais", () => {
  for (const category of categories) {
    const message = buildWhatsAppMessage({
      category: category.slug,
      specs: { powerCv: "5 CV", application: "Água & manutenção" },
    });
    assert.ok(message.includes(category.shortTitle));
    assert.ok(message.includes("Não sei informar"));
    assert.ok(message.includes("Água & manutenção"));
    const url = new URL(
      buildWhatsAppUrl({
        category: category.slug,
        specs: { powerCv: "5 CV", application: "Água & manutenção" },
      }),
      "http://localhost:3000",
    );
    assert.equal(url.origin, "http://localhost:3000");
    assert.equal(url.pathname, PREVIEW_PATH);
    assert.equal(url.search, "");
    assert.equal(new URLSearchParams(url.hash.slice(1)).get("text"), message);
  }
});

test("mensagens de ajuda conservam o termo pesquisado sem enviar automaticamente", () => {
  const message = buildWhatsAppMessage({
    query: "bomba & motor 5 CV",
    help: true,
  });
  assert.ok(message.includes("Minha pesquisa: bomba & motor 5 CV"));
  assert.ok(message.includes("Não conheço as especificações"));
  assert.ok(buildWhatsAppUrl().startsWith(PREVIEW_PATH));
});

test("consulta simples leva o equipamento e a busca ao WhatsApp", () => {
  for (const category of categories) {
    const url = new URL(
      buildWhatsAppUrl({ category: category.slug, query: "5 CV & 220 V" }),
      "http://localhost:3000",
    );
    const message = new URLSearchParams(url.hash.slice(1)).get("text") ?? "";
    assert.ok(message.includes(`Equipamento: ${category.shortTitle}`));
    assert.ok(message.includes("Minha pesquisa: 5 CV & 220 V"));
    assert.ok(!message.includes("Não sei informar"));
  }
});

test("trocar uma consulta de motor por bomba não atribui a marca anterior à bomba", () => {
  const message = buildWhatsAppMessage({
    category: "bombas-dagua",
    specs: { brand: "WEG" },
  });
  assert.equal(message.includes("WEG"), false);
});

test("todos os exemplos de pesquisa do briefing são reconhecidos", () => {
  const queries = [
    "Motor 5 cavalos",
    "Motor 5 CV",
    "Motor trifásico WEG",
    "Motor 3 fases 380V",
    "Motor monofásico 2 CV",
    "Motor 220 volts",
    "Motor de 1750 RPM",
    "Bomba de água",
    "Bomba d'água 2 CV",
    "Redutor industrial",
  ];
  for (const query of queries)
    assert.equal(parseSearch(query).recognized, true, query);
});

test("decimais, tensão composta, grafia e unidades têm saída consistente", () => {
  assert.equal(parseSearch("motor 1.50 cv").specs.powerCv, "1,5 CV");
  assert.equal(parseSearch("motor 0,750 cv").specs.powerCv, "0,75 CV");
  assert.equal(parseSearch("motor 0.55 kW").specs.powerKw, "0,55 kW");
  assert.equal(parseSearch("motor 127 / 220 volts").specs.voltage, "127/220 V");
  assert.equal(
    parseSearch("motor tensão elétrica: 380").specs.voltage,
    "380 V",
  );
  assert.equal(
    parseSearch("motor 1750 rotações por minuto").specs.rpm,
    "1.750 RPM",
  );
  assert.equal(
    parseSearch("  MÓTOR   TRIFÁSICO  ").category,
    "motores-trifasicos",
  );
  assert.equal(parseSearch("motro").recognized, true);
  assert.equal(parseSearch("bmoba").category, "bombas-dagua");
});

test("redutores reconhecem rotação antes ou depois da direção e valores decimais", () => {
  const first = parseSearch(
    "redutor relação 30:1 rotação de entrada: 1.750 RPM e rotação de saída: 58,3 RPM torque 150,5 N.m",
  );
  assert.equal(first.specs.ratio, "30:1");
  assert.equal(first.specs.inputRpm, "1.750 RPM");
  assert.equal(first.specs.outputRpm, "58,3 RPM");
  assert.equal(first.specs.torque, "150,5 Nm");
  const second = parseSearch(
    "redutor 1750 RPM de entrada e 60 RPM de saída redução 1:29,5",
  );
  assert.equal(second.specs.inputRpm, "1.750 RPM");
  assert.equal(second.specs.outputRpm, "60 RPM");
  assert.equal(second.specs.ratio, "1:29,5");
});

test("dados avançados e configurações opcionais de todas as categorias permanecem consultáveis", () => {
  const result = parseSearch(
    "motor trifásico WEG 4 polos 60 Hz IP55 0,75 CV 220 V",
  );
  assert.deepEqual(result.specs, {
    powerCv: "0,75 CV",
    voltage: "220 V",
    poles: "4 polos",
    frequency: "60 Hz",
    protection: "IP55",
    brand: "WEG",
  });
  for (const category of categories) {
    assert.ok(category.fields.some((field) => field.advanced));
    assert.ok(
      category.fields.every((field) => Boolean(field.key && field.label)),
    );
    const specs = Object.fromEntries(
      category.fields.map((field) => [field.key, `Valor de ${field.label}`]),
    );
    const message = buildWhatsAppMessage({ category: category.slug, specs });
    for (const value of Object.values(specs))
      assert.ok(message.includes(value), value);
  }
});

test("dados desconhecidos ou caracteres de controle não entram como campos comerciais", () => {
  const message = buildWhatsAppMessage({
    specs: { secret: "campo desconhecido", application: "Indústria\nTeste" },
    query: "\u0000bomba\n2 CV",
  });
  assert.equal(message.includes("campo desconhecido"), false);
  assert.ok(message.includes("Indústria Teste"));
  assert.ok(message.includes("Minha pesquisa: bomba 2 CV"));
  assert.equal(parseSearch("x".repeat(700)).query.length, 500);
});

test("a demonstração mantém a mensagem no fragmento da página local", () => {
  const message = "Consulta #2: 5 CV & 380 V\nBomba d’água";
  const link = buildWhatsAppUrl(message);
  assert.ok(link.startsWith("/demonstracao#text="));
  const url = new URL(link, "http://127.0.0.1:3000");
  assert.equal(url.search, "");
  assert.equal(new URLSearchParams(url.hash.slice(1)).get("text"), message);
});

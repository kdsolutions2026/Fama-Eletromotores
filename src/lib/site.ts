const locality = "São José do Rio Preto";
const region = "SP";

export const site = {
  name: "FAMA Eletromotores",
  whatsappDisplay: "Ver mensagem",
  phoneDisplay: "Atendimento simulado",
  phoneHref: "/demonstracao#telefone",
  instagram: "https://www.instagram.com/famaeletromotores/",
  facebook: "https://www.facebook.com/famaeletrotecnica",
  maps: "https://maps.app.goo.gl/1mTXr2hqdruyg9o76",
  city: `${locality} – ${region}`,
  address: {
    street: "Av. Danilo Galeazzi, 3361",
    district: "Jardim João Paulo II",
    locality,
    region,
    postalCode: "15051-000",
    country: "BR",
  },
};

export const socialProfiles = [
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@famaeletromotores",
    href: site.instagram,
  },
  {
    platform: "facebook",
    label: "Facebook",
    handle: "@famaeletrotecnica",
    href: site.facebook,
  },
] as const;

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
).origin;

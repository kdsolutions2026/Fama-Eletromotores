import type { Metadata } from "next";
import { site, siteUrl } from "@/lib/site";

const facade = {
  url: "/images/og-fama-fachada.jpg",
  width: 1200,
  height: 630,
  alt: "Fachada da FAMA Eletromotores em São José do Rio Preto",
};

export function pageMetadata({
  path,
  title,
  description,
  image = facade,
}: {
  path: string;
  title: string;
  description: string;
  image?: typeof facade;
}): Metadata {
  const url = new URL(path, siteUrl).href;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      locale: "pt_BR",
      siteName: site.name,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

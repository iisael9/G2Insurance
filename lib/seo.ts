import type { Metadata } from "next";
import { site } from "./site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

const shareImage = {
  url: `${site.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "G2 Business & Auto Insurance — business and auto insurance in Ontario, CA",
};

export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const url = path === "/" ? site.url : `${site.url}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: site.name,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}

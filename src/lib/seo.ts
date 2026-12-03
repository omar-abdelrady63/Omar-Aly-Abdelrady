import type { Metadata, ResolvingMetadata } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { techStack } from "@/data/tech-stack";

const DEFAULT_SITE_URL = "https://omaralyabdelrady.vercel.app";

export const SITE_DESCRIPTION =
  "Full-Stack Web Developer building scalable React, Next.js, TypeScript, Node.js, real-time WebSocket, and AI applications. Based in Port Said, Egypt — available for global remote roles.";

export function getSiteUrl(
  env: Record<string, string | undefined> = process.env
): string {
  const raw =
    env.NEXT_PUBLIC_SITE_URL?.trim() ||
    env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    env.VERCEL_URL?.trim() ||
    DEFAULT_SITE_URL;

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}

export const SITE_URL = getSiteUrl();

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildRootJsonLd() {
  const personId = `${SITE_URL}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: profile.name,
        alternateName: profile.arabicName,
        description: SITE_DESCRIPTION,
        inLanguage: ["en", "ar"],
        author: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: profile.arabicName,
        jobTitle: profile.role,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        email: `mailto:${profile.email}`,
        sameAs: [profile.links.github, profile.links.linkedin],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Port Said",
          addressCountry: "EG",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Suez Canal University",
        },
        knowsAbout: techStack.map((t) => t.name),
      },
    ],
  };
}

export function buildHomeJsonLd() {
  const personId = `${SITE_URL}/#person`;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: `${profile.name} | ${profile.role}`,
    mainEntity: { "@id": personId },
    hasPart: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((p, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: p.title,
          description: p.fullDescription,
          codeRepository: p.repoUrl,
          url: p.liveUrl ?? p.repoUrl,
          programmingLanguage: p.stack,
          author: { "@id": personId },
        },
      })),
    },
  };
}

export async function buildPageMetadata(
  options: { title: string; description: string; path: string },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const parentMeta = await parent;
  const fullTitle = `${options.title} | ${profile.name}`;

  return {
    title: options.title,
    description: options.description,
    alternates: { canonical: options.path },
    openGraph: {
      ...parentMeta.openGraph,
      url: options.path,
      title: fullTitle,
      description: options.description,
    },
    twitter: {
      ...parentMeta.twitter,
      title: fullTitle,
      description: options.description,
    },
  };
}

export function buildSubpageJsonLd(options: {
  path: string;
  name: string;
  description: string;
  type: "WebApplication" | "VideoGame";
  applicationCategory: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": options.type,
    url: `${SITE_URL}${options.path}`,
    name: options.name,
    description: options.description,
    applicationCategory: options.applicationCategory,
    operatingSystem: "Web Browser",
    inLanguage: ["en", "ar"],
    author: { "@id": `${SITE_URL}/#person` },
  };
}

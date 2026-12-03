import type { Metadata, ResolvingMetadata } from "next";
import { CompatibilityClient } from "@/components/compatibility/CompatibilityClient";
import { Navbar } from "@/components/portfolio/Navbar";
import { profile } from "@/data/profile";
import {
  buildPageMetadata,
  buildSubpageJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

const pageTitle = `Compatibility Check | ${profile.name}`;
const pageDescription = `Evaluate role, tech stack, and team compatibility with ${profile.name} across 5 engineering axes and generate a tailored, ATS-ready PDF CV.`;

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  return buildPageMetadata(
    {
      title: "Compatibility Check",
      description: pageDescription,
      path: "/compatibility",
    },
    parent
  );
}

// صفحة اختبار التوافق عشان نشوف هننفع نشتغل سوا ولا لأ بصراحة
export default function CompatibilityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildSubpageJsonLd({
              path: "/compatibility",
              name: pageTitle,
              description: pageDescription,
              type: "WebApplication",
              applicationCategory: "BusinessApplication",
            })
          ),
        }}
      />
      <Navbar />
      <CompatibilityClient />
    </>
  );
}

import type { Metadata, ResolvingMetadata } from "next";
import { ZeroGSlothDash } from "@/components/play/ZeroGSlothDash";
import { Navbar } from "@/components/portfolio/Navbar";
import { profile } from "@/data/profile";
import {
  buildPageMetadata,
  buildSubpageJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

const pageTitle = `Zero-G Sloth Dash | ${profile.name}`;
const pageDescription =
  "60fps HTML5 Canvas orbital arcade mini-game starring Omar Aly's Astronaut Sloth mascot.";

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  return buildPageMetadata(
    {
      title: "Zero-G Sloth Dash",
      description: pageDescription,
      path: "/play",
    },
    parent
  );
}

// لو زهقت من الكلام الجد تعالى العب شوية مع الكسلان في الفضاء
export default function PlayPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildSubpageJsonLd({
              path: "/play",
              name: pageTitle,
              description: pageDescription,
              type: "VideoGame",
              applicationCategory: "Game",
            })
          ),
        }}
      />
      <Navbar />
      <ZeroGSlothDash />
    </>
  );
}

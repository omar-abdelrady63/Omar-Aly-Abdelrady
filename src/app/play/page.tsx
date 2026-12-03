import type { Metadata } from "next";
import { ZeroGSlothDash } from "@/components/play/ZeroGSlothDash";
import { Navbar } from "@/components/portfolio/Navbar";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Zero-G Sloth Dash | ${profile.name}`,
  description:
    "60fps Canvas orbital arcade mini-game starring the Astronaut Sloth mascot.",
};

// لو زهقت من الكلام الجد تعالى العب شوية مع الكسلان في الفضاء
export default function PlayPage() {
  return (
    <>
      <Navbar />
      <ZeroGSlothDash />
    </>
  );
}

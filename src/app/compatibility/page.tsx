import type { Metadata } from "next";
import { CompatibilityClient } from "@/components/compatibility/CompatibilityClient";
import { Navbar } from "@/components/portfolio/Navbar";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Compatibility Check | ${profile.name}`,
  description: `Evaluate role, tech stack, and team compatibility with ${profile.name} and generate a tailored ATS-ready PDF CV.`,
};

// صفحة اختبار التوافق عشان نشوف هننفع نشتغل سوا ولا لأ بصراحة
export default function CompatibilityPage() {
  return (
    <>
      <Navbar />
      <CompatibilityClient />
    </>
  );
}

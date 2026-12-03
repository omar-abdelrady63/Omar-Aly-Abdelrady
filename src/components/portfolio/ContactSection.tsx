"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { LocationGlobeLazy } from "@/components/contact/LocationGlobeLazy";
import { DownloadCvButton } from "@/components/cv/CvDrawer";
import { CopyEmailButton } from "@/components/portfolio/CopyEmailButton";
import { TechStackSection } from "@/components/portfolio/TechStackSection";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { profile } from "@/data/profile";
import { translations } from "@/data/translations";
import { usePreferences } from "@/lib/preferences";

// آخر المحطة: لو عجبك الشغل ابعت رسالة ومتتكسفش
export function ContactSection() {
  const { locale } = usePreferences();
  const t = translations[locale];

  return (
    <section
      id="contact"
      data-chapter="contact"
      aria-labelledby="contact-heading"
      className="flex min-h-dvh flex-col justify-center gap-10 py-24"
    >
      <TechStackSection />

      <Separator />

      <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col gap-6 rounded-2xl border border-border/80 bg-card/75 p-6 shadow-xs backdrop-blur-md dark:shadow-none sm:p-8">
          <div className="flex flex-col gap-2">
            <h2
              id="contact-heading"
              className="text-3xl font-semibold sm:text-4xl"
            >
              {t.contact.heading}
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {t.contact.intro}
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border bg-background/60 p-4">
            <span className="text-xs font-medium text-muted-foreground">
              {t.contact.directEmail}
            </span>
            <code
              id="contact-email"
              dir="ltr"
              className="w-fit font-mono text-sm text-foreground select-all"
            >
              {profile.email}
            </code>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              nativeButton={false}
              render={<a href={`mailto:${profile.email}`} />}
            >
              <Mail data-icon="inline-start" />
              {t.contact.sendEmail}
            </Button>

            <CopyEmailButton email={profile.email} />

            <DownloadCvButton variant="outline" />

            <Button
              variant="secondary"
              nativeButton={false}
              render={<Link href="/compatibility" />}
            >
              <Sparkles data-icon="inline-start" aria-hidden="true" />
              {t.contact.checkCompatibility}
            </Button>
          </div>

          <Separator />

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {t.contact.github}
              <ArrowUpRight
                data-icon="inline-end"
                className="rtl:-scale-x-100"
              />
            </Button>

            <Button
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {t.contact.linkedin}
              <ArrowUpRight
                data-icon="inline-end"
                className="rtl:-scale-x-100"
              />
            </Button>
          </div>
        </div>

        <LocationGlobeLazy />
      </div>
    </section>
  );
}

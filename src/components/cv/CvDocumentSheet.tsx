import type { CvDocument } from "@/data/cvs";
import { cn } from "cn";

interface CvDocumentSheetProps {
  doc: CvDocument;
  forPrint?: boolean;
  className?: string;
}

function compactUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

// ورقة الـ CV نفسها متقسمة ومتظبطة للعرض وللطباعة زي الكتاب ما قال
export function CvDocumentSheet({
  doc,
  forPrint = false,
  className,
}: CvDocumentSheetProps) {
  const isRtl = doc.locale === "ar";
  const labels = doc.sectionLabels;

  return (
    <article
      dir={isRtl ? "rtl" : "ltr"}
      lang={doc.locale}
      className={cn(
        "bg-white text-slate-900 text-start leading-normal",
        forPrint
          ? "w-full p-0 text-[10.5pt] leading-[1.45]"
          : "mx-auto w-full max-w-[48rem] rounded-xl border border-slate-200 p-6 shadow-sm sm:p-9 text-[13.5px] leading-[1.55]",
        isRtl && "tracking-normal leading-[1.65]",
        className
      )}
    >
      <header className="flex flex-col gap-2 border-b border-slate-300 pb-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            className={cn(
              "font-semibold text-slate-950",
              forPrint ? "text-[18pt]" : "text-xl sm:text-2xl",
              isRtl ? "tracking-normal" : "tracking-tight"
            )}
          >
            {doc.name}
          </h2>
          {doc.tailoredFor ? (
            <span className="rounded border border-teal-700/25 bg-teal-50 px-2 py-0.5 text-[11px] font-medium text-teal-800">
              {labels.tailoredPrefix}{" "}
              <bdi dir="auto">{doc.tailoredFor}</bdi>
            </span>
          ) : null}
        </div>

        <p className="font-medium text-teal-800 text-[14px]">
          <bdi dir="auto">{doc.roleTitle}</bdi>
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-700">
          <span>{doc.location}</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span>{doc.availability}</span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <a
            href={`mailto:${doc.email}`}
            className="text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-teal-800"
          >
            <bdi dir="ltr">{doc.email}</bdi>
          </a>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <a
            href={doc.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-teal-800"
          >
            <bdi dir="ltr">{compactUrl(doc.githubUrl)}</bdi>
          </a>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <a
            href={doc.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-800 underline decoration-slate-300 underline-offset-2 hover:text-teal-800"
          >
            <bdi dir="ltr">{compactUrl(doc.linkedinUrl)}</bdi>
          </a>
        </div>
      </header>

      <div className={cn("flex flex-col", forPrint ? "gap-3.5 pt-3" : "gap-5 pt-4")}>
        <section className="flex flex-col gap-1.5">
          <h3 className="border-b border-slate-200 pb-1 text-xs font-semibold text-teal-800">
            {labels.summary}
          </h3>
          <p className="text-pretty text-slate-800">{doc.summary}</p>
        </section>

        <section className="flex flex-col gap-1.5">
          <h3 className="border-b border-slate-200 pb-1 text-xs font-semibold text-teal-800">
            {labels.skills}
          </h3>
          <ul className="flex flex-col gap-1">
            {doc.skills.map((group) => (
              <li key={group.label} className="text-slate-800">
                <span className="font-semibold text-slate-950">
                  {group.label}:{" "}
                </span>
                <bdi dir="ltr" className="text-slate-700">
                  {group.items.join(" · ")}
                </bdi>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="border-b border-slate-200 pb-1 text-xs font-semibold text-teal-800">
            {labels.projects}
          </h3>
          <div className={cn("flex flex-col", forPrint ? "gap-2.5" : "gap-3.5")}>
            {doc.projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col gap-1 break-inside-avoid"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-1.5">
                    <span className="font-semibold text-slate-950">
                      <bdi dir="ltr">{project.title}</bdi>
                    </span>
                    <span aria-hidden="true" className="text-slate-400">
                      —
                    </span>
                    <span className="text-slate-700">{project.subtitle}</span>
                  </div>

                  <div className="flex items-center gap-2.5 text-[11px] font-medium">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-800 underline decoration-teal-700/30 underline-offset-2"
                    >
                      {labels.repoLink}
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-800 underline decoration-teal-700/30 underline-offset-2"
                      >
                        {labels.liveLink}
                      </a>
                    ) : null}
                  </div>
                </div>

                <ul className="flex list-disc flex-col gap-0.5 ps-4 text-slate-800">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="text-pretty">
                      {bullet}
                    </li>
                  ))}
                </ul>

                <p className="text-[11px] text-slate-600">
                  <bdi dir="ltr">{project.stack.join(" · ")}</bdi>
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-1.5 break-inside-avoid">
          <h3 className="border-b border-slate-200 pb-1 text-xs font-semibold text-teal-800">
            {labels.experience}
          </h3>
          <div className="flex flex-col gap-2">
            {doc.experience.map((item) => (
              <div key={`${item.title}-${item.period}`} className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-slate-950">
                    {item.title} ·{" "}
                    <span className="font-medium text-slate-700">
                      {item.organization}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-600 tabular-nums">
                    <bdi dir="ltr">{item.period}</bdi>
                  </span>
                </div>
                <p className="text-pretty text-slate-700">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-1.5 break-inside-avoid">
          <h3 className="border-b border-slate-200 pb-1 text-xs font-semibold text-teal-800">
            {labels.education}
          </h3>
          <div className="flex flex-col gap-2">
            {doc.education.map((item) => (
              <div key={`${item.title}-${item.period}`} className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-slate-950">
                    {item.title} ·{" "}
                    <span className="font-medium text-slate-700">
                      {item.organization}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-600 tabular-nums">
                    <bdi dir="ltr">{item.period}</bdi>
                  </span>
                </div>
                <p className="text-pretty text-slate-700">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-1.5 break-inside-avoid">
          <h3 className="border-b border-slate-200 pb-1 text-xs font-semibold text-teal-800">
            {labels.certifications}
          </h3>
          <ul className="flex flex-col gap-1.5">
            {doc.certifications.map((item) => (
              <li key={`${item.title}-${item.period}`} className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-slate-950">
                    {item.title} ·{" "}
                    <span className="font-medium text-slate-700">
                      {item.organization}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-600 tabular-nums">
                    <bdi dir="ltr">{item.period}</bdi>
                  </span>
                </div>
                <p className="text-pretty text-slate-700">{item.details}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}

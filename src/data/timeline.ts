import type { TimelinePropMode } from "@/lib/scroll-world";

export type TimelineKind = "experience" | "education";

export interface CertificateAsset {
  title: string;
  issuer: string;
  date: string;
  imagePath: string;
  aspectRatio: number;
  width: number;
  height: number;
}

export interface TimelineEntry {
  id: string;
  chapterId:
    | "timeline-scu"
    | "timeline-iti-php-2024"
    | "timeline-iti-php-2025"
    | "timeline-nti-web-2025"
    | "timeline-iti-node-2025"
    | "timeline-thinktree";
  kind: TimelineKind;
  period: string;
  title: string;
  organization: string;
  description: string;
  propMode: TimelinePropMode;
  certificate?: CertificateAsset;
}

// خط الزمن بتاع الدراسة والتدريبات وصور الشهادات
export const timeline: TimelineEntry[] = [
  {
    id: "scu-cs",
    chapterId: "timeline-scu",
    kind: "education",
    period: "2023 - 2027",
    title: "Faculty of Computer Science",
    organization: "Suez Canal University",
    description: "Studying Computer Science. Expected graduation in 2027. Grade: C+.",
    propMode: "graduation",
  },
  {
    id: "iti-php-2024",
    chapterId: "timeline-iti-php-2024",
    kind: "education",
    period: "2024",
    title: "Full Stack PHP Camp",
    organization: "ITI Port Said",
    description: "120 hours intensive course on PHP and Full Stack development.",
    propMode: "certificate",
    certificate: {
      title: "Full Stack PHP Camp",
      issuer: "ITI Port Said",
      date: "2024",
      imagePath: "/certificates/iti-php-2024.jpg",
      aspectRatio: 1039 / 1500,
      width: 1039,
      height: 1500,
    },
  },
  {
    id: "iti-php-2025",
    chapterId: "timeline-iti-php-2025",
    kind: "education",
    period: "July 2025",
    title: "Full Stack PHP Camp (Again)",
    organization: "ITI Port Said",
    description: "Advanced consolidation of PHP skills.",
    propMode: "certificate",
    certificate: {
      title: "Full Stack PHP Camp (Advanced Consolidation)",
      issuer: "ITI Port Said",
      date: "July 2025",
      imagePath: "/certificates/iti-php-2025.jpg",
      aspectRatio: 1038 / 1500,
      width: 1038,
      height: 1500,
    },
  },
  {
    id: "nti-web-2025",
    chapterId: "timeline-nti-web-2025",
    kind: "education",
    period: "Mid July 2025",
    title: "Web Designer Course",
    organization: "NTI",
    description: "Focus on UI/UX and Frontend Design.",
    propMode: "certificate",
    certificate: {
      title: "Web Designer Course",
      issuer: "NTI",
      date: "Mid July 2025",
      imagePath: "/certificates/nti-web-2025.jpg",
      aspectRatio: 698 / 542,
      width: 698,
      height: 542,
    },
  },
  {
    id: "iti-node-2025",
    chapterId: "timeline-iti-node-2025",
    kind: "education",
    period: "August 2025",
    title: "Backend Node.js Camp",
    organization: "ITI Ismailia",
    description: "163 hours course mastering Node.js backend development.",
    propMode: "certificate",
    certificate: {
      title: "Backend Node.js Camp",
      issuer: "ITI Ismailia",
      date: "August 2025",
      imagePath: "/certificates/iti-node-2025.jpg",
      aspectRatio: 1049 / 1599,
      width: 1049,
      height: 1599,
    },
  },
  {
    id: "thinktree-coach",
    chapterId: "timeline-thinktree",
    kind: "experience",
    period: "June 2026 - December 2026",
    title: "Bronze Chess Coach",
    organization: "ThinkTree",
    description:
      "Teaching kids between 5-18 yo how to play chess from beginner to mid level.",
    propMode: "chess",
  },
];

export const CERTIFICATE_ASSETS: CertificateAsset[] = timeline.flatMap((entry) =>
  entry.certificate ? [entry.certificate] : []
);

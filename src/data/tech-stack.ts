export type TechCategory = "Frontend" | "Backend" | "Data & DevOps";

export type TechId =
  | "nextjs"
  | "react"
  | "typescript"
  | "nodejs"
  | "express"
  | "mongodb"
  | "postgresql"
  | "prisma"
  | "php"
  | "laravel"
  | "python"
  | "docker"
  | "tailwind"
  | "threejs"
  | "socketio"
  | "git";

export interface TechItem {
  id: TechId;
  name: string;
  category: TechCategory;
}

// كل التقنيات والأدوات اللي بستخدمها متصنفة حسب المجال
export const techStack: TechItem[] = [
  { id: "nextjs", name: "Next.js", category: "Frontend" },
  { id: "react", name: "React", category: "Frontend" },
  { id: "typescript", name: "TypeScript", category: "Frontend" },
  { id: "nodejs", name: "Node.js", category: "Backend" },
  { id: "express", name: "Express", category: "Backend" },
  { id: "mongodb", name: "MongoDB", category: "Data & DevOps" },
  { id: "postgresql", name: "PostgreSQL", category: "Data & DevOps" },
  { id: "prisma", name: "Prisma", category: "Data & DevOps" },
  { id: "php", name: "PHP", category: "Backend" },
  { id: "laravel", name: "Laravel", category: "Backend" },
  { id: "python", name: "Python", category: "Backend" },
  { id: "docker", name: "Docker", category: "Data & DevOps" },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend" },
  { id: "threejs", name: "Three.js", category: "Frontend" },
  { id: "socketio", name: "Socket.io", category: "Backend" },
  { id: "git", name: "Git", category: "Data & DevOps" },
];

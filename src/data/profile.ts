export interface Profile {
  name: string;
  arabicName: string;
  role: string;
  subheadline: string;
  location: string;
  availability: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
  };
  mascotModelPath: string;
  mascotDracoPath: string;
  mascotAttribution: string;
}

// البيانات الأساسية واللينكات بتاعتي كلها في مكان واحد
export const profile: Profile = {
  name: "Omar Aly Abd-Elrady",
  arabicName: "عمر علي عبدالراضي",
  role: "Full-Stack Web Developer",
  subheadline:
    "Building scalable web applications, AI-powered platforms, and real-time systems with clean engineering and effortless UX.",
  location: "Port Said, Egypt",
  availability: "Global Remote",
  // ده الإيميل الرسمي للشغل، ابعت في أي وقت وإن شاء الله نرد بسرعة
  email: "29abdelrady29@gmail.com",
  links: {
    github: "https://github.com/omar-abdelrady63",
    linkedin: "https://www.linkedin.com/in/omar-aly-7271252b1/",
  },
  mascotModelPath: "/models/mascot.glb",
  mascotDracoPath: "/draco/",
  mascotAttribution: "3D Mascot: Custom Astronaut Sloth",
};

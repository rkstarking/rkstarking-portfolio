export const PORTFOLIO_FALLBACK = {
  profile: {
    name: "Roushan Kumar",
    role: "Full-Stack Python & React Developer",
    tagline:
      "I like to build fast, production-ready web apps & AI-integrated sites using React, Django, FastAPI, and PostgreSQL.",
    avatar_url: "", // Leave empty to use local fallback asset, or paste Supabase Storage URL later
    resume_url:
      "https://txnxipqaqzmqpidtagym.supabase.co/storage/v1/object/public/portfolio-assets/Roushan%20Kumar%20-%20Full-Stack%20Developer%20Resume.pdf",
    // ...socials

    about_image_url: "", // Leave empty to use local AboutImg, or paste Supabase Storage URL later
    bio: "I am a Full-Stack Developer specializing in Python, Django, FastAPI, and React. I enjoy turning complex ideas into fast, clean, and reliable web applications—from database architecture to responsive interfaces.",
    skills: [
      {
        id: "frontend",
        category: "Frontend",
        items: [
          "React.js",
          "JavaScript (ES6+)",
          "Tailwind CSS",
          "HTML5",
          "CSS3",
          "Bootstrap",
        ],
      },
      {
        id: "backend",
        category: "Backend",
        items: [
          "Python",
          "Django",
          "Django REST Framework",
          "FastAPI",
          "Flask",
          "PostgreSQL",
          "MySQL",
          "MongoDB",
        ],
      },
      {
        id: "tools",
        category: "Tools",
        items: [
          "Git & GitHub",
          "Linux",
          "Supabase",
          "Vercel",
          "VS Code",
          "Postman",
        ],
      },
    ],
    // Inside PORTFOLIO_FALLBACK.profile in src/data/portfolioConfig.js
    socials: {
      github: "https://github.com/rkstarking",
      linkedin: "https://www.linkedin.com/in/rkstarking/", // Update or leave "" to auto-hide
      instagram: "https://instagram.com/rk_starking1",
      email: "raushanr1k@gmail.com",
      whatsapp:
        "https://api.whatsapp.com/send/?phone=9709052216&text&type=phone_number&app_absent=0", // Add "https://wa.me/91..." when ready, or leave "" to auto-hide
      facebook: "", // Add URL if desired, or leave "" to auto-hide
    },
  },
  //   profile: {
  //     name: "Roushan Kumar",
  //     role: "Full-Stack Developer",
  //     tagline:
  //       "Building clean, scalable web applications with React, Python, and Django.",
  //     location: "Bihar, India",
  //     email: "your.email@example.com",
  //     resume_url: "/resume.pdf",

  //     about_image_url: "", // Leave empty to use local AboutImg, or paste Supabase Storage URL later
  //     bio: "I am a Full-Stack Developer specializing in Python, Django, FastAPI, and React. I enjoy turning complex ideas into fast, clean, and reliable web applications—from database architecture to responsive interfaces.",
  //     skills: [
  //       {
  //         id: "frontend",
  //         category: "Frontend",
  //         items: [
  //           "React.js",
  //           "JavaScript (ES6+)",
  //           "Tailwind CSS",
  //           "HTML5",
  //           "CSS3",
  //           "Bootstrap",
  //         ],
  //       },
  //       {
  //         id: "backend",
  //         category: "Backend",
  //         items: [
  //           "Python",
  //           "Django",
  //           "Django REST Framework",
  //           "FastAPI",
  //           "Flask",
  //           "PostgreSQL",
  //           "MySQL",
  //           "MongoDB",
  //         ],
  //       },
  //       {
  //         id: "tools",
  //         category: "Tools",
  //         items: [
  //           "Git & GitHub",
  //           "Linux",
  //           "Supabase",
  //           "Vercel",
  //           "VS Code",
  //           "Postman",
  //         ],
  //       },
  //     ],
  //   },

  // Matches your future Supabase `experiences` table columns
  experiences: [
    {
      id: "exp-1",
      role: "Full-Stack Web Developer",
      company: "Radhe Digital Solution",
      duration: "2026 — Present",
      highlights: [
        "Designed and deployed responsive web applications and SEO setups for educational institutions and local businesses.",
        "Built custom QR-based admission and inquiry workflows.",
      ],
      display_order: 1,
    },
  ],
  // Inside PORTFOLIO_FALLBACK in src/data/portfolioConfig.js
  availability: {
    is_open: true,
    headline: "Open to Work",
    summary:
      "Entry-Level Full Stack, Backend (Django / FastAPI), or Frontend (React) Developer • Open to Remote & Relocation (Patna, Noida, Delhi-NCR, Gurugram)",
    cta_label: "Contact Me",
    cta_href: "#contact",
  },

  // Matches your future Supabase `projects` table columns
  // Inside PORTFOLIO_FALLBACK in src/data/portfolioConfig.js
  projects: [
    {
      id: "proj-1",
      title: "Genbuzz",
      description:
        "Campus social platform built with Next.js and Supabase featuring real-time feeds, authentication, and student communities.",
      tech_stack: ["Next.js", "React", "Tailwind CSS", "Supabase"],
      live_url: "https://genbuzz.in",
      github_url: "https://github.com/rkstarking",
      image_url: "", // Falls back to local scrnshot.webp until Supabase Storage URL is added
      featured: true,
      display_order: 1,
    },
    {
      id: "proj-2",
      title: "Django Blog Engine",
      description:
        "Full-stack blogging platform with role-based authentication, category filtering, CRUD workflows, and custom error middleware.",
      tech_stack: ["Python", "Django", "PostgreSQL", "Tailwind CSS"],
      live_url: "",
      github_url: "https://github.com/Raushankumarop/blog2",
      image_url: "",
      featured: true,
      display_order: 2,
    },
    {
      id: "proj-3",
      title: "Vidya Solution & Study Helper",
      description:
        "Exam preparation and school portal featuring AI-assisted question generation and responsive student study tools.",
      tech_stack: ["React", "FastAPI", "Generative AI", "Tailwind CSS"],
      live_url: "https://vidyasolution.in",
      github_url: "https://github.com/rkstarking",
      image_url: "",
      featured: true,
      display_order: 3,
    },
  ],
};
export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "work", label: "Work", href: "#work" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

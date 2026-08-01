export const SITE_URL = "https://anurag.virtualized.in";
export const SITE_NAME = "Anurag Vashist Portfolio";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/my-logo.png`;

export const DEFAULT_KEYWORDS =
  "Anurag Vashist, syncswithanurag, software developer, software engineer, AI developer, AI engineer, SaaS developer, SaaS engineer, system design, systems design, full stack developer, full stack engineer, React developer, frontend developer, TypeScript developer, Node.js developer, LiveKit, WebRTC, Kickcall AI, iTRUST, Mohali, Bluebash, portfolio, scalable architecture, product engineer";

export type PageMetaConfig = {
  title: string;
  description: string;
  path: string;
  keywords?: string;
};

export const PAGE_META: Record<string, PageMetaConfig> = {
  "/": {
    path: "/",
    title:
      "Anurag Vashist | syncswithanurag | Software Developer, AI & SaaS Engineer",
    description:
      "Anurag Vashist (syncswithanurag) — software developer, AI developer, and SaaS engineer in Mohali, India. 3+ years building React/TypeScript products, Kickcall AI, iTRUST, LiveKit/WebRTC, and system design for scalable apps.",
  },
  "/about": {
    path: "/about",
    title: "About Anurag Vashist | Software & AI Developer in Mohali",
    description:
      "About Anurag Vashist — frontend software developer with 3+ years of experience at Bluebash. Specializes in React, TypeScript, SaaS UI, AI product interfaces, and system design.",
  },
  "/skills": {
    path: "/skills",
    title: "Skills | Anurag Vashist — React, System Design, SaaS & AI",
    description:
      "Technical skills of Anurag Vashist: React, TypeScript, Next.js, Node.js, LiveKit, WebRTC, Docker, AWS, system design, AI product UI, and SaaS engineering.",
  },
  "/projects": {
    path: "/projects",
    title: "Projects | Anurag Vashist — Kickcall AI, iTRUST & SaaS Work",
    description:
      "Featured projects by Anurag Vashist: Kickcall AI voice/communication SaaS and iTRUST healthcare communication & payments — React, TypeScript, LiveKit, WebRTC.",
  },
  "/experience": {
    path: "/experience",
    title: "Experience | Anurag Vashist — Software Developer at Bluebash",
    description:
      "Work experience of Anurag Vashist at Bluebash Consulting and Escalon — software developer roles spanning React, TypeScript, realtime collaboration, and SaaS delivery.",
  },
  "/github": {
    path: "/github",
    title: "GitHub | syncswithanurag — Anurag Vashist Open Source",
    description:
      "GitHub profile syncswithanurag — live-delivery-tracking, aabhushanam, vite-react-starter, and open-source work by software developer Anurag Vashist.",
  },
  "/contact": {
    path: "/contact",
    title: "Contact Anurag Vashist | Hire Software / AI / SaaS Developer",
    description:
      "Contact Anurag Vashist (anurag.syncs@gmail.com) for software development, AI product UI, SaaS engineering, system design, and full-stack collaboration.",
  },
};

const PROJECT_META: Record<string, PageMetaConfig> = {
  "kickcall-ai": {
    path: "/projects/kickcall-ai",
    title: "Kickcall AI | Anurag Vashist — AI Communication SaaS",
    description:
      "Kickcall AI case study by Anurag Vashist — AI-powered voice/communication SaaS UI with React, TypeScript, LiveKit, React Flow, and production observability.",
  },
  itrust: {
    path: "/projects/itrust",
    title: "iTRUST | Anurag Vashist — Healthcare Communication Platform",
    description:
      "iTRUST case study by Anurag Vashist — healthcare messaging, calling, and payments UI with React, TypeScript, Twilio, WebRTC, Stripe, and PayArc.",
  },
};

export function getPageMeta(pathname: string): PageMetaConfig {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  if (PAGE_META[normalized]) {
    return PAGE_META[normalized];
  }

  if (normalized.startsWith("/projects/")) {
    const id = normalized.replace("/projects/", "");
    if (PROJECT_META[id]) {
      return PROJECT_META[id];
    }

    return {
      path: normalized,
      title: "Project | Anurag Vashist — Software Developer Portfolio",
      description:
        "Project details from Anurag Vashist’s portfolio — software, SaaS, AI product UI, and full-stack engineering work.",
    };
  }

  return PAGE_META["/"];
}

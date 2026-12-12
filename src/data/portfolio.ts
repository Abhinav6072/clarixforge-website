export interface LiveProject {
  id: string;
  label: "Live Project";
  category: string;
  title: string;
  liveUrl: string;
  screenshot: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export interface PortfolioDemo {
  id: string;
  label: "Concept Demo";
  category: string;
  title: string;
  problem: string;
  solution: string;
  stack: string[];
  highlights: string[];
  accent: "cyan" | "blue" | "purple";
}

export interface CaseStudyBlueprint {
  id: string;
  label: "Concept Architecture";
  industry: string;
  title: string;
  challenge: string;
  architecture: string[];
  workflowSteps: string[];
  expectedImpact: string;
}

// Verified live projects submitted by Founder Abhinav Singh.
export const liveProjects: LiveProject[] = [
  {
    id: "live-pdi360points",
    label: "Live Project",
    category: "Automotive Platform",
    title: "PDI 360 Points — Automotive Inspection Platform",
    liveUrl: "https://www.pdi360points.com/",
    screenshot: "/projects/pdi360points.webp",
    description:
      "Production automotive pre-delivery inspection platform built for vehicle buyers—featuring 360-point technical checks, inspector booking flows, and verified PDF diagnostic reports.",
    highlights: [
      "Structured 360-point inspection service presentation",
      "Doorstep & dealership inspection booking workflow",
      "Mobile-responsive UI built for buyer trust",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PDF Reports"],
  },
  {
    id: "live-kashidahome",
    label: "Live Project",
    category: "E-commerce Website",
    title: "Kashida Home — Luxury Bedding & Home Store",
    liveUrl: "https://www.kashidahome.com/",
    screenshot: "/projects/kashidahome.webp",
    description:
      "Live D2C e-commerce storefront for Indian cotton luxury bedding, bedsheets, and home essentials—designed around visual product storytelling and smooth mobile shopping.",
    highlights: [
      "Editorial product showcase & collection browsing",
      "Clean mobile-first shopping and checkout flow",
      "Fast storefront experience tailored for D2C conversion",
    ],
    stack: ["React", "Next.js", "E-commerce", "Responsive UI", "SEO"],
  },
  {
    id: "live-coding-adda",
    label: "Live Project",
    category: "Full-Stack Web Platform",
    title: "Coding Adda — Interactive Learning Platform",
    liveUrl: "https://coding-adda-three.vercel.app/",
    screenshot: "/projects/coding-adda.webp",
    description:
      "Full-stack MERN learning platform combining structured programming paths, real-time community discussions, and progress tracking.",
    highlights: [
      "Structured tutorials & interactive learning flows",
      "Real-time community features powered by Socket.io",
      "MERN + Redis backend architecture",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "Redis"],
  },
];

// Internal industry prototypes clearly labeled Concept Demo (never misrepresented as external clients).
export const portfolioDemos: PortfolioDemo[] = [
  {
    id: "demo-clinic-booking",
    label: "Concept Demo",
    category: "Clinics & Healthcare",
    title: "CarePulse Clinic Booking & AI Receptionist",
    problem:
      "Clinics miss evening patient inquiries when reception lines are closed or busy.",
    solution:
      "A mobile booking portal with doctor slot selection, an AI FAQ assistant for timings/fees, and instant reception confirmation alerts.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "AI API"],
    highlights: [
      "Prevents double-booked appointment slots",
      "Answers patient questions 24/7",
      "Reception approval queue with WhatsApp handoff",
    ],
    accent: "cyan",
  },
  {
    id: "demo-bistro-order",
    label: "Concept Demo",
    category: "Restaurants & Cafes",
    title: "SaffronTable Direct Ordering & Table Reserve",
    problem:
      "Restaurants lose 25%–30% profit margin per order to third-party delivery apps.",
    solution:
      "A fast QR digital menu, table reservation form, and 1-tap WhatsApp order summary builder for direct customer orders.",
    stack: ["Next.js", "TypeScript", "WhatsApp CTA", "Payment Ready"],
    highlights: [
      "Loads quickly on mobile data inside restaurants",
      "Zero aggregator commission on direct orders",
      "Instant WhatsApp order summary for kitchen staff",
    ],
    accent: "blue",
  },
  {
    id: "demo-saas-ops",
    label: "Concept Demo",
    category: "SaaS & Automation",
    title: "LeadFlow AI Content & CRM Operations Hub",
    problem:
      "Growing businesses lose track of leads across Excel sheets and miss daily social posting.",
    solution:
      "A unified Next.js + MongoDB admin dashboard combining lead follow-up tracking with an AI content drafting and approval queue.",
    stack: ["Next.js", "Node.js", "MongoDB", "Zod", "AI Pipeline"],
    highlights: [
      "Human approval gate before external publishing",
      "Lead status, follow-up dates & estimated value tracking",
      "Secure environment-isolated API keys",
    ],
    accent: "purple",
  },
];

export const caseStudyBlueprints: CaseStudyBlueprint[] = [
  {
    id: "blueprint-clinic",
    label: "Concept Architecture",
    industry: "Clinics & Diagnostics",
    title: "24/7 Patient Inquiry & Slot Confirmation System",
    challenge:
      "Patients searching late at night abandon static websites when they cannot check consultation hours or request an appointment immediately.",
    architecture: [
      "Fast Next.js mobile site + doctor schedule view",
      "AI Knowledge Assistant restricted strictly to verified clinic FAQs",
      "MongoDB appointment store + reception alert dashboard",
    ],
    workflowSteps: [
      "Visitor asks about consultation timings or available slots",
      "AI answers from verified clinic info and collects name, phone & slot",
      "Server validates details and prevents spam submissions",
      "Reception confirms the appointment in one click",
    ],
    expectedImpact:
      "Captures after-hours patient inquiries automatically while keeping final scheduling under staff control.",
  },
  {
    id: "blueprint-coaching",
    label: "Concept Architecture",
    industry: "Coaching Institutes & EdTech",
    title: "Automated Batch Inquiry & Counseling Pipeline",
    challenge:
      "Admission teams spend hours answering repetitive fee, syllabus, and batch timing questions across calls and WhatsApp.",
    architecture: [
      "Course catalog & batch landing pages",
      "Counseling inquiry form with course & city tags",
      "Automated counselor notification + lead status CRM",
    ],
    workflowSteps: [
      "Student explores course track and submits inquiry",
      "Lead enters CRM automatically with 'New Inquiry' status",
      "Instant confirmation & WhatsApp handoff triggers",
      "Counselor tracks follow-up dates in one dashboard",
    ],
    expectedImpact:
      "Replaces scattered notebooks/Excel sheets with a clear admission pipeline.",
  },
  {
    id: "blueprint-b2b-saas",
    label: "Concept Architecture",
    industry: "Startups & International Agencies",
    title: "Multi-Tenant SaaS MVP with Milestone Delivery",
    challenge:
      "Founders need to launch a reliable v1 software product quickly while retaining full code ownership.",
    architecture: [
      "Next.js App Router + strict TypeScript domain layer",
      "Tenant-isolated MongoDB collections & secure auth",
      "Stripe / Razorpay subscription webhooks",
    ],
    workflowSteps: [
      "Free discovery call locks core v1 features & budget",
      "Auth, workspaces & core product ship in Milestone 1–2",
      "Billing, SEO, security checks & full repo handover finish launch",
    ],
    expectedImpact:
      "Gives founders clean, maintainable software they fully own.",
  },
];

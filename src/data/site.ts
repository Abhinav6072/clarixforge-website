export const siteConfig = {
  name: "ClarixForge Technologies",
  shortName: "ClarixForge",
  tagline: "Building Intelligent Digital Solutions.",
  founder: {
    name: "Abhinav Singh",
    role: "Founder & CEO",
    bio: "Full Stack Software Engineer specializing in JavaScript, TypeScript, React, Next.js, Node.js, Express.js, and MongoDB—focused on building fast, scalable, and practical software for real businesses.",
    portfolioUrl: "https://abhinav-portfolio-tawny.vercel.app/",
    githubUrl: "https://github.com/Abhinav6072",
    linkedinUrl: "https://www.linkedin.com/in/abhinav-singh-a6a5b3385",
  },
  location: {
    locality: "Najafgarh",
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    display: "Najafgarh, Delhi, India (Remote-First Worldwide)",
  },
  hours: {
    display: "24/7 Support (Monday – Saturday) • Closed Sunday",
    short: "Mon–Sat: 24/7 • Sun: Closed",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://clarixforge.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "abhinavsingh93110@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919352896072",
  phoneDisplay: "+91 93528 96072",
  markets: ["Najafgarh & Delhi NCR", "India", "United States", "United Kingdom", "Australia"],
  social: {
    github: "https://github.com/Abhinav6072",
    linkedin: "https://www.linkedin.com/in/abhinav-singh-a6a5b3385",
    instagram: "https://www.instagram.com/clarixforge.ai/",
    x: "https://x.com/ClarixForgfe_Ai",
  },
};

export function getWhatsAppUrl(customText?: string): string {
  const num = siteConfig.whatsappNumber.replace(/[^0-9]/g, "");
  const text = encodeURIComponent(
    customText ||
      "Hi Abhinav, I visited ClarixForge Technologies and would like to discuss a project."
  );
  return `https://wa.me/${num}?text=${text}`;
}

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

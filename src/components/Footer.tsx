import Link from "next/link";
import { servicesData } from "@/data/services";
import { siteConfig, getWhatsAppUrl } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070709] text-[#A1A1AA]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src="/brand/logo-mark.svg" alt="ClarixForge mark" className="h-8 w-8" />
              <div>
                <div className="font-display text-base font-bold text-[#F7F5F0]">
                  ClarixForge Technologies
                </div>
                <div className="text-xs text-[#E89B3C]">{siteConfig.tagline}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              Based in {siteConfig.location.locality}, {siteConfig.location.city}. Founded by{" "}
              {siteConfig.founder.name}—helping local Indian businesses and global clients grow with
              fast websites, online stores, custom software, and AI.
            </p>
            <div className="flex flex-wrap gap-3 text-xs">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5C77E]"
              >
                Instagram
              </a>
              <span>&bull;</span>
              <a
                href={siteConfig.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5C77E]"
              >
                X
              </a>
              <span>&bull;</span>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5C77E]"
              >
                LinkedIn
              </a>
              <span>&bull;</span>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5C77E]"
              >
                GitHub
              </a>
              <span>&bull;</span>
              <a
                href={siteConfig.founder.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5C77E]"
              >
                Portfolio
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[#F7F5F0]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesData.map((s) => (
                <li key={s.slug}>
                  <Link href={s.route} className="transition-colors hover:text-[#F5C77E]">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[#F7F5F0]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#F5C77E]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#F5C77E]">
                  Services &amp; Pricing
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-[#F5C77E]">
                  Live Projects &amp; Demos
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-[#F5C77E]">
                  How We Solve Problems
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5C77E]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-[#F7F5F0]">
              Direct Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                Call / WhatsApp:{" "}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5C77E] hover:underline"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                Email:{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-[#F7F5F0] hover:text-[#F5C77E]">
                  {siteConfig.email}
                </a>
              </li>
              <li className="text-xs text-zinc-400">{siteConfig.hours.short}</li>
              <li className="pt-2">
                <Link href="/privacy-policy" className="hover:text-[#F5C77E]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#F5C77E]">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Najafgarh, Delhi &bull; India | United States | United Kingdom | Australia</p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link"
import { NAV, SITE } from "@/lib/site"

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-[#f5f5f7]">Watts Analysis</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#86868b]">
            Match footage and data turned into decisions coaches can act on, for
            clubs, academies and national teams.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2.5">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="text-sm text-[#a1a1a6] transition-colors hover:text-white"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-medium tracking-[0.14em] text-[#86868b] uppercase">
            Get in touch
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                className="text-[#a1a1a6] hover:text-white"
                href={`mailto:${SITE.email}`}
              >
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                className="text-[#a1a1a6] hover:text-white"
                href={`tel:${SITE.phoneHref}`}
              >
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                className="text-[#a1a1a6] hover:text-white"
                href={SITE.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-6 text-center text-xs text-[#86868b]">
        &copy; 2026 Watts Analysis. Built for modern performance environments.
      </p>
    </footer>
  )
}

import Link from "next/link";
import { InstagramLogo, PinterestLogo, TiktokLogo } from "@phosphor-icons/react/dist/ssr";
import { BrandMark } from "@/components/brand-mark";

const groups = [
  ["Shop", "All Plants", "New Arrivals", "Best Sellers", "Accessories"],
  ["Learn", "Plant Care", "Care Guides", "Delivery", "Gift Cards"],
  ["Company", "About", "Sustainability", "Journal", "Contact"]
];

export function SiteFooter() {
  return (
    <footer className="bg-[#07100c] text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.2fr_2fr]">
        <div>
          <BrandMark />
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/62">
            Verdant pairs carefully sourced plants with calm guidance, considered
            packaging, and support that lasts beyond delivery.
          </p>
          <div className="mt-8 flex gap-3">
            {[InstagramLogo, PinterestLogo, TiktokLogo].map((Icon, index) => (
              <Link
                key={index}
                href="/contact"
                className="grid size-10 place-items-center rounded-full border border-white/12 text-white/70 hover:bg-white/10 hover:text-white"
                aria-label="Verdant social link"
              >
                <Icon size={18} weight="light" />
              </Link>
            ))}
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {groups.map(([title, ...links]) => (
            <div key={title}>
              <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/42">
                {title}
              </h2>
              <ul className="mt-5 grid gap-3 text-sm text-white/68">
                {links.map((link) => (
                  <li key={link}>
                    <Link href={link === "About" ? "/about" : link === "Contact" ? "/contact" : "/shop"} className="hover:text-white">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/42 md:flex-row md:items-center md:justify-between">
        <p>2026 Verdant. All rights reserved.</p>
        <div className="flex gap-5">
          <Link href="/contact">Privacy</Link>
          <Link href="/contact">Terms</Link>
          <Link href="/contact">Accessibility</Link>
        </div>
      </div>
    </footer>
  );
}

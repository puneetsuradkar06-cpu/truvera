import Link from "next/link";

const footerLinks = [
  { label: "Product", href: "/product" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/truevera",
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/[0.07] p-[28px_44px] flex flex-col md:flex-row justify-between items-center gap-[20px] md:gap-0 text-center md:text-left">
      {/* ── LEFT: Logo + links ── */}
      <div className="flex flex-col items-center md:items-start gap-[20px] md:gap-3">
        {/* Logo */}
        <Link href="/" className="no-underline inline-block">
          <span className="font-display font-bold text-[16px] tracking-[2.5px] select-none text-white">
            TRUE<span className="text-gold">VERA</span>
          </span>
        </Link>

        {/* Footer nav links */}
        <nav className="flex flex-row gap-6 flex-wrap justify-center md:justify-start">
          {footerLinks.map(({ label, href, external }) => {
            const className = "font-body text-[12px] text-white/32 hover:text-white/60 no-underline transition-colors duration-200 whitespace-nowrap";
            if (external) {
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {label}
                </a>
              );
            }
            return (
              <Link key={label} href={href} className={className}>
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* ── RIGHT: Email + copyright ── */}
      <div className="flex flex-col items-center md:items-end gap-[20px] md:gap-[6px]">
        <a
          href="mailto:hello@truevera.com"
          className="font-body text-[12px] text-white/32 hover:text-white/60 no-underline transition-colors duration-200"
        >
          hello@truevera.com
        </a>

        <p className="font-body text-[11px] text-white/18 m-0">
          © 2026 TRUEVERA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

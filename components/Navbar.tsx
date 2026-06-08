"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Product", href: "/product" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`sticky top-0 z-50 px-11 py-[18px] flex items-center justify-between border-b border-white/[0.07] transition-all duration-300 ease-in-out ${
        scrolled
          ? "bg-[#0A0F1E]/95 shadow-[0_1px_20px_rgba(0,0,0,0.4)] backdrop-blur-[12px]"
          : "bg-navy"
      }`}>
        <Link href="/" className="no-underline">
          <span className="font-display font-bold text-[16px] tracking-[2.5px] select-none text-white">
            TRUE<span className="text-gold">VERA</span>
          </span>
        </Link>

        {/* ── Desktop nav ── */}
        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`font-body text-[13px] transition-colors duration-200 no-underline ${
                  isActive ? "text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="font-body text-[12px] font-semibold text-navy bg-gold px-5 py-[9px] rounded-[6px] no-underline hover:brightness-110 transition-all duration-200"
          >
            Book Demo
          </Link>
        </nav>

        {/* ── Hamburger (mobile only) ── */}
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex md:hidden flex-col justify-center items-center gap-[4px] w-6 h-6 cursor-pointer bg-transparent border-none p-0 text-white focus:outline-none"
        >
          {menuOpen ? (
            <div className="relative w-5 h-5 flex flex-col justify-center items-center">
              <span className="w-5 h-[2px] bg-white rounded-full rotate-45 absolute transition-transform duration-200" />
              <span className="w-5 h-[2px] bg-white rounded-full -rotate-45 absolute transition-transform duration-200" />
            </div>
          ) : (
            <div className="flex flex-col gap-[4px]">
              <span className="w-5 h-[2px] bg-white rounded-full transition-all duration-200" />
              <span className="w-5 h-[2px] bg-white rounded-full transition-all duration-200" />
              <span className="w-5 h-[2px] bg-white rounded-full transition-all duration-200" />
            </div>
          )}
        </button>
      </header>

      {/* ── Mobile menu (slide-down) ── */}
      <div
        className={`fixed left-0 w-full bg-navy border-t border-white/[0.07] z-40 transition-all duration-300 ease-in-out md:hidden overflow-hidden ${
          menuOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
        style={{ top: "57px" }}
      >
        <div className="flex flex-col p-[20px_24px] gap-4">
          {navLinks.map(({ label, href }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`font-body text-[15px] no-underline transition-colors duration-200 ${
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}

          <div className="pt-1">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="block text-center font-body text-[12px] font-semibold text-navy bg-gold px-5 py-[9px] rounded-[6px] no-underline hover:brightness-110 transition-all duration-200 w-full"
            >
              Book Demo
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

"use client";

import { useState, useEffect } from "react";

export default function AboutHero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="bg-navy-dark p-[48px_20px] md:p-[80px_44px] border-b border-white/[0.06] text-center overflow-hidden">
      {/* Decorative lines row */}
      <div
        className="flex justify-center gap-3 mb-9 items-center"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 400ms cubic-bezier(0.16, 1, 0.3, 1) 100ms, transform 400ms cubic-bezier(0.16, 1, 0.3, 1) 100ms",
        }}
      >
        <span className="block w-[60px] h-[2px] bg-gold/50" />
        <span className="block w-[32px] h-[2px] bg-gold/25" />
        <span className="block w-[16px] h-[2px] bg-gold/12" />
      </div>

      {/* Headline */}
      <h1
        className="font-display text-[28px] md:text-[38px] font-bold leading-tight text-white max-w-[620px] mx-auto mb-5"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 500ms cubic-bezier(0.16, 1, 0.3, 1) 200ms, transform 500ms cubic-bezier(0.16, 1, 0.3, 1) 200ms",
        }}
      >
        Building the <span className="text-gold">operating system</span> for modern recruitment agencies.
      </h1>

      {/* Subheadline */}
      <p
        className="font-body text-[15px] text-white/50 max-w-[560px] mx-auto leading-[1.75] m-0"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 500ms cubic-bezier(0.16, 1, 0.3, 1) 300ms, transform 500ms cubic-bezier(0.16, 1, 0.3, 1) 300ms",
        }}
      >
        TRUEVERA is focused on helping recruitment agencies streamline operations, automate workflows, and scale more efficiently through connected operational infrastructure.
      </p>
    </section>
  );
}

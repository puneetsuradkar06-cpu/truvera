"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function ProductHero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="bg-navy border-b border-white/[0.06] p-[48px_20px] md:p-[72px_44px] grid grid-cols-1 md:grid-cols-2 gap-12 items-center overflow-hidden">
      {/* ── LEFT ── */}
      <div className="flex flex-col">
        {/* Eyebrow */}
        <p
          className="font-body text-[11px] text-gold tracking-[2px] uppercase m-0 mb-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 400ms cubic-bezier(0.16, 1, 0.3, 1) 100ms, transform 400ms cubic-bezier(0.16, 1, 0.3, 1) 100ms",
          }}
        >
          The Platform
        </p>

        {/* Headline */}
        <h1
          className="font-display text-[26px] min-[480px]:text-[28px] md:text-[40px] font-bold leading-[1.13] text-white m-0 mb-[18px]"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 500ms cubic-bezier(0.16, 1, 0.3, 1) 200ms, transform 500ms cubic-bezier(0.16, 1, 0.3, 1) 200ms",
          }}
        >
          One Platform.{" "}
          <span className="text-gold">
            Complete Recruitment Operations.
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className="font-body text-[14px] md:text-[15px] text-white/50 leading-[1.75] max-w-[420px] m-0 mb-[30px]"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 500ms cubic-bezier(0.16, 1, 0.3, 1) 300ms, transform 500ms cubic-bezier(0.16, 1, 0.3, 1) 300ms",
          }}
        >
          TRUEVERA centralizes recruitment workflows into one intelligent
          operating system designed to automate operations, improve
          efficiency, and help agencies scale smarter.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(16px)",
            transition: "opacity 400ms cubic-bezier(0.16, 1, 0.3, 1) 400ms, transform 400ms cubic-bezier(0.16, 1, 0.3, 1) 400ms",
          }}
        >
          <Link
            href="/contact"
            className="font-body text-[12px] font-semibold text-navy bg-gold p-[9px_20px] rounded-[6px] no-underline hover:brightness-110 transition-all duration-200 text-center tracking-[0.3px]"
          >
            Book Demo
          </Link>
          <a
            href="#waitlist"
            className="font-body text-[12px] font-semibold text-white bg-transparent border border-white/20 p-[9px_20px] rounded-[6px] no-underline hover:border-white/50 transition-all duration-200 text-center tracking-[0.3px]"
          >
            Join Waitlist
          </a>
        </div>
      </div>

      {/* ── RIGHT — Enhanced Dashboard Mockup ── */}
      <div
        className="hidden min-[480px]:block order-last md:order-none"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateX(0)" : "translateX(30px)",
          transition: "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) 300ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) 300ms",
        }}
      >
        <RecruitmentOSMockup />
      </div>
    </section>
  );
}

/* ─── Recruitment OS Mockup ──────────────────────────────────── */

function RecruitmentOSMockup() {
  return (
    <div className="bg-navy-light border border-white/10 rounded-xl overflow-hidden">
      {/* Top bar */}
      <div className="bg-[#111827] p-[10px_16px] border-b border-white/[0.07] flex items-center gap-[10px]">
        <div className="flex gap-[6px] items-center">
          {(["#FF5F57", "#FEBC2E", "#28C840"] as const).map((c) => (
            <span
              key={c}
              className="w-[7px] h-[7px] rounded-full inline-block"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <span className="font-body text-[10px] text-white/30 tracking-[1px] uppercase">
          TRUEVERA — Recruitment OS
        </span>
      </div>

      {/* Sidebar + Main */}
      <div className="flex">
        {/* Left sidebar */}
        <div className="hidden md:flex w-[120px] shrink-0 bg-navy border-r border-white/6 py-3 flex-col">
          {[
            { label: "Jobs", active: true },
            { label: "Candidates", active: false },
            { label: "Interviews", active: false },
            { label: "Automation", active: false },
            { label: "Analytics", active: false },
          ].map(({ label, active }) => (
            <div
              key={label}
              className={`p-[8px_14px] font-body text-[10px] cursor-default border-l-2 ${
                active ? "text-gold border-gold" : "text-white/40 border-transparent"
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-3 min-w-0">
          {/* Header row */}
          <div className="flex justify-between items-center mb-2.5">
            <span className="font-display text-[11px] font-bold text-white">
              Candidate Pipeline
            </span>
            <span className="font-body text-[9px] color-gold text-gold bg-gold/15 p-[2px_8px] rounded-full">
              24 Active
            </span>
          </div>

          {/* Kanban columns */}
          <div className="flex gap-2">
            {/* APPLIED */}
            <KanbanColumn title="Applied">
              <KanbanCard name="S. Verma" role="iOS Dev" />
            </KanbanColumn>

            {/* SCREENING */}
            <KanbanColumn title="Screening">
              <KanbanCard
                name="R. Sharma"
                role="React Dev"
                badge={{ label: "AI", bg: "rgba(201,168,76,0.15)", color: "#C9A84C" }}
              />
              <KanbanCard name="A. Khan" role="PM" />
            </KanbanColumn>

            {/* SHORTLISTED */}
            <KanbanColumn title="Shortlisted">
              <KanbanCard
                name="P. Mehta"
                role="Analyst"
                badge={{ label: "✓", bg: "rgba(16,185,129,0.15)", color: "#10B981" }}
              />
            </KanbanColumn>

            {/* INTERVIEW */}
            <KanbanColumn title="Interview">
              <KanbanCard
                name="A. Kapoor"
                role="Designer"
                badge={{ label: "Scheduled", bg: "rgba(99,102,241,0.15)", color: "#818CF8" }}
              />
            </KanbanColumn>
          </div>

          {/* Analytics bar */}
          <div className="mt-2.5 pt-2.5 border-t border-white/6 flex items-center">
            {[
              { label: "Avg Score: 7.8" },
              { label: "Hired: 8" },
              { label: "Pipeline: 186" },
            ].map(({ label }, idx) => (
              <span key={label} className="flex items-center">
                {idx > 0 && (
                  <span className="inline-block w-[1px] h-2.5 bg-white/12 mx-2" />
                )}
                <span className="font-body text-[9px] text-white/40">
                  {label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Kanban Sub-components ──────────────────────────────────── */

function KanbanColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 min-w-0">
      <p className="font-body text-[9px] text-white/35 uppercase tracking-[1px] m-0 mb-1.5">
        {title}
      </p>
      {children}
    </div>
  );
}

function KanbanCard({
  name,
  role,
  badge,
}: {
  name: string;
  role: string;
  badge?: { label: string; bg: string; color: string };
}) {
  return (
    <div className="bg-[#111827] border border-white/5 rounded-md p-2 mb-1 transition-all duration-150 hover:bg-white/[0.02]">
      <p className="font-body text-[10px] text-white m-0 truncate mb-1">
        {name}
      </p>
      <p className="font-body text-[9px] text-white/35 m-0 truncate mb-1">
        {role}
      </p>
      {badge && (
        <span
          className="font-body text-[8px] p-[1px_6px] rounded-full inline-block"
          style={{
            background: badge.bg,
            color: badge.color,
          }}
        >
          {badge.label}
        </span>
      )}
    </div>
  );
}

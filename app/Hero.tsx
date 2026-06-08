"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div className="bg-navy border-b border-white/[0.06] p-[48px_20px] md:p-[72px_44px] grid grid-cols-1 md:grid-cols-2 gap-12 items-center overflow-hidden">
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
            Recruitment Infrastructure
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
            The Operating System for{" "}
            <span className="text-gold">Recruitment</span> Agencies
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
            A unified platform designed to automate workflows, streamline
            operations, and help recruitment agencies scale smarter.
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
              className="font-body text-[12px] font-semibold text-navy bg-gold p-[9px_20px] rounded-[6px] no-underline hover:brightness-110 transition-all duration-200 tracking-[0.3px] text-center"
            >
              Book Demo
            </Link>
            <a
              href="#waitlist"
              className="font-body text-[12px] font-semibold text-white bg-transparent border border-white/20 p-[9px_20px] rounded-[6px] no-underline hover:border-white/50 transition-all duration-200 tracking-[0.3px] text-center"
            >
              Join Waitlist
            </a>
          </div>

          {/* Trust text */}
          <p
            className="font-body text-[11px] text-white/28 mt-4 m-0"
            style={{
              opacity: loaded ? 1 : 0,
              transition: "opacity 400ms cubic-bezier(0.16, 1, 0.3, 1) 500ms",
            }}
          >
            Built for modern recruitment operations.
          </p>
        </div>

        {/* ── RIGHT — Dashboard Mockup ── */}
        <div
          className="hidden min-[480px]:block order-last md:order-none"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateX(0)" : "translateX(30px)",
            transition: "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) 300ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) 300ms",
          }}
        >
          <DashboardMockup />
        </div>
      </div>
    </>
  );
}

/* ─── Dashboard Mockup ───────────────────────────────────────── */

function DashboardMockup() {
  return (
    <div className="bg-navy-light border border-white/10 rounded-xl overflow-hidden text-left">
      {/* Top bar */}
      <div className="bg-[#111827] p-[10px_16px] border-b border-white/[0.07] flex items-center gap-[10px]">
        {/* Traffic lights */}
        <div className="flex gap-[6px] items-center">
          {(["#FF5F57", "#FEBC2E", "#28C840"] as const).map((color) => (
            <span
              key={color}
              className="w-[7px] h-[7px] rounded-full inline-block"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <span className="font-body text-[10px] text-white/30 tracking-[1.2px] uppercase">
          Operations Dashboard
        </span>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-[10px] p-[14px_16px]">
        {[
          { label: "Active Jobs", value: "24", sub: "↑ 4 this week" },
          { label: "Candidates", value: "186", sub: "↑ 12 new" },
          { label: "Interviews", value: "11", sub: "Today" },
        ].map(({ label, value, sub }) => (
          <div
            key={label}
            className="bg-navy border border-white/[0.07] rounded-lg p-3"
          >
            <p className="font-body text-[10px] text-white/30 m-0 mb-1">
              {label}
            </p>
            <p className="font-display text-[22px] font-bold text-white m-0 mb-[3px] leading-none">
              {value}
            </p>
            <p className="font-body text-[9px] text-gold m-0">
              {sub}
            </p>
          </div>
        ))}
      </div>

      {/* Candidate Pipeline */}
      <div className="p-[0_16px_14px]">
        <p className="font-body text-[10px] text-white/30 tracking-[1px] uppercase m-0 mb-2">
          Candidate Pipeline
        </p>

        {[
          {
            initials: "RS",
            avatarBg: "rgba(99,102,241,0.18)",
            avatarColor: "#818CF8",
            name: "Riya Sharma",
            role: "Senior React Developer",
            badge: "Shortlisted",
            badgeBg: "rgba(16,185,129,0.12)",
            badgeColor: "#10B981",
          },
          {
            initials: "AK",
            avatarBg: "rgba(201,168,76,0.15)",
            avatarColor: "#C9A84C",
            name: "Arjun Kapoor",
            role: "Product Manager",
            badge: "AI Screening",
            badgeBg: "rgba(201,168,76,0.12)",
            badgeColor: "#C9A84C",
          },
          {
            initials: "PM",
            avatarBg: "rgba(16,185,129,0.15)",
            avatarColor: "#10B981",
            name: "Priya Mehta",
            role: "Data Analyst",
            badge: "Interview",
            badgeBg: "rgba(99,102,241,0.12)",
            badgeColor: "#818CF8",
          },
        ].map(({ initials, avatarBg, avatarColor, name, role, badge, badgeBg, badgeColor }) => (
          <div
            key={name}
            className="bg-navy border border-white/5 rounded-[7px] p-[8px_10px] mb-[6px] flex items-center gap-[10px] hover:bg-white/[0.02] transition-colors duration-150"
          >
            {/* Avatar */}
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 font-body"
              style={{ background: avatarBg, color: avatarColor }}
            >
              {initials}
            </div>

            {/* Name + Role */}
            <div className="flex-1 min-w-0">
              <p className="font-body text-[11px] text-white/80 m-0 truncate">
                {name}
              </p>
              <p className="font-body text-[10px] text-white/28 m-0 truncate">
                {role}
              </p>
            </div>

            {/* Badge */}
            <span
              className="font-body text-[9px] p-[2px_8px] rounded-full shrink-0 whitespace-nowrap"
              style={{ background: badgeBg, color: badgeColor }}
            >
              {badge}
            </span>
          </div>
        ))}
      </div>

      {/* Workflow Automation */}
      <div className="hidden md:block p-[0_16px_14px]">
        <p className="font-body text-[10px] text-white/30 tracking-[1px] uppercase m-0 mb-2">
          Workflow Automation
        </p>

        {[
          { text: "Email follow-up triggered", dotColor: "#10B981" },
          { text: "Interview slot booked — Kapoor", dotColor: "#C9A84C" },
          { text: "CV scoring completed — 3 profiles", dotColor: "#818CF8" },
        ].map(({ text, dotColor }) => (
          <div
            key={text}
            className="bg-navy border border-white/5 rounded-[6px] p-[7px_10px] mb-[5px] flex justify-between items-center gap-8"
          >
            <span className="font-body text-[10px] text-white/55">
              {text}
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: dotColor }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

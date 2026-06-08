import type { Metadata } from "next";
import Link from "next/link";
import AboutHero from "./AboutHero";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: 'About',
  description: 'Building the operating system for modern recruitment agencies. Learn about our vision and what we are building.',
  alternates: {
    canonical: 'https://truevera.com/about'
  }
}

export default function AboutPage() {
  return (
    <div className="bg-navy min-h-screen">
      <AboutHero />
      <ProblemWeSee />
      <WhyExists />
      <OurVision />
      <WhatWeAreBuilding />
      <StillEarly />
      <FinalCta />
    </div>
  );
}

/* ─── Shared helpers ─────────────────────────────────────────── */

function GoldDivider() {
  return <div className="w-8 h-[2px] bg-gold mb-3.5" />;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-body text-[11px] text-gold tracking-[2px] uppercase m-0 mb-3">
      {children}
    </p>
  );
}

function SectionH2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-[30px] font-semibold leading-tight text-white m-0 ${className}`}>
      {children}
    </h2>
  );
}

/* ─── Section 1: Hero ────────────────────────────────────────── */

/* ─── Section 2: The Problem We See ──────────────────────────── */

function ProblemWeSee() {
  return (
    <section className="bg-navy-light p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
      <AnimateOnScroll delay={0}>
        <GoldDivider />
        <SectionLabel>THE PROBLEM WE SEE</SectionLabel>
        <SectionH2 className="mb-6 max-w-[540px]">
          Recruitment operations are becoming increasingly complex.
        </SectionH2>

        <div className="font-body text-[15px] text-white/50 leading-[1.8] max-w-[620px] flex flex-col gap-4">
          <p className="m-0">
            Many recruitment agencies still rely on disconnected tools, repetitive manual processes, and operational workflows that create inefficiencies as teams grow.
          </p>
          <p className="m-0">
            Managing candidate pipelines, screening, coordination, reporting, and operational processes across multiple systems slows down productivity and makes scaling difficult. Modern recruitment teams need infrastructure built for operational efficiency.
          </p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}

/* ─── Section 3: Why TRUEVERA Exists ─────────────────────────── */

function WhyExists() {
  return (
    <section className="bg-navy p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
      <AnimateOnScroll delay={0}>
        <GoldDivider />
        <SectionLabel>WHY WE&apos;RE BUILDING THIS</SectionLabel>
        <SectionH2 className="mb-6">
          Why we&apos;re building TRUEVERA.
        </SectionH2>

        <div className="font-body text-[15px] text-white/50 leading-[1.8] max-w-[680px] flex flex-col gap-5">
          <p className="m-0">
            TRUEVERA started with a <strong className="text-white font-bold">simple observation:</strong> Recruitment agencies spend too much time managing operational complexity instead of focusing on growth.
          </p>
          <p className="m-0">
            What began as conversations around recruitment automation evolved into a <strong className="text-white font-bold">much bigger vision:</strong> Building a centralized operating system designed specifically for recruitment operations.
          </p>
          <p className="m-0">
            Instead of relying on multiple disconnected tools and repetitive workflows, agencies should be able to manage operations through one intelligent platform built for efficiency and scalability.
          </p>
          <p className="m-0">
            That&apos;s the direction TRUEVERA is building toward.
          </p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}

/* ─── Section 4: Our Vision ──────────────────────────────────── */

function OurVision() {
  return (
    <section className="bg-navy-dark p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
      <AnimateOnScroll delay={0}>
        <GoldDivider />
        <SectionLabel>OUR VISION</SectionLabel>
        <SectionH2 className="mb-6">
          Our vision
        </SectionH2>

        <div className="font-body text-[15px] text-white/50 leading-[1.8] max-w-[680px] flex flex-col gap-5">
          <p className="m-0">
            We believe the future of recruitment operations will be more automated, more connected, and operationally smarter.
          </p>
          <p className="m-0">
            TRUEVERA is being built to help recruitment agencies modernize workflows, improve operational visibility, and create scalable infrastructure for long-term growth.
          </p>
          <p className="text-white font-medium m-0">
            Our goal is not simply to build automation tools.
          </p>
          <p className="text-white font-medium m-0">
            Our goal is to build the operational foundation recruitment agencies can scale on.
          </p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}

/* ─── Section 5: What We're Building ─────────────────────────── */

const buildBlocks = [
  {
    num: "01",
    title: "Unified Operations",
    text: "Manage recruitment workflows from one centralized platform.",
  },
  {
    num: "02",
    title: "Intelligent Automation",
    text: "Reduce repetitive manual work through AI-powered operational workflows.",
  },
  {
    num: "03",
    title: "Operational Visibility",
    text: "Track workflows, pipelines, and operational activity in real time.",
  },
  {
    num: "04",
    title: "Scalable Infrastructure",
    text: "Support growing recruitment teams with connected operational systems.",
  },
];

function WhatWeAreBuilding() {
  return (
    <section className="bg-navy-light p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
      <AnimateOnScroll delay={0}>
        <GoldDivider />
        <SectionLabel>WHAT WE&apos;RE BUILDING</SectionLabel>
        <SectionH2 className="mb-9">
          What TRUEVERA is building
        </SectionH2>
      </AnimateOnScroll>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {buildBlocks.map(({ num, title, text }, idx) => (
          <AnimateOnScroll key={num} delay={idx * 100}>
            <div className="bg-navy border border-white/[0.08] rounded-[10px] p-7 transition-colors duration-200 cursor-default hover:border-gold/30">
              <span className="font-body text-[11px] text-gold font-bold tracking-[1.5px] block mb-3">{num}</span>
              <h3 className="font-display text-[16px] font-bold text-white m-0 mb-2">{title}</h3>
              <p className="font-body text-[13px] text-white/42 leading-[1.65] m-0">{text}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}

/* ─── Section 6: Still Early ─────────────────────────────────── */

function StillEarly() {
  return (
    <section className="bg-navy p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
      <AnimateOnScroll delay={0}>
        <GoldDivider />
        <SectionLabel>OUR JOURNEY</SectionLabel>
        <SectionH2 className="mb-6">
          Still early. Still building.
        </SectionH2>

        <div className="max-w-[620px]">
          <p className="font-body text-[15px] text-white/50 leading-[1.8] m-0 mb-6">
            TRUEVERA is currently in the early stages of product development and industry research. We&apos;re actively refining the platform, understanding recruitment workflows, and building the operational foundation for the future of recruitment agencies. The journey is just beginning.
          </p>
          <p className="font-body text-[13px] text-white/28 italic m-0">
            &quot;Building with a long-term vision focused on operational efficiency, scalability, and trust.&quot;
          </p>
        </div>
      </AnimateOnScroll>
    </section>
  );
}

/* ─── Section 7: Final CTA ───────────────────────────────────── */

function FinalCta() {
  return (
    <section className="bg-navy-dark p-[48px_20px] md:p-[90px_44px] text-center">
      <AnimateOnScroll delay={0}>
        <div className="w-8 h-[2px] bg-gold mx-auto mb-5" />

        <h2 className="font-display text-[26px] md:text-[34px] font-bold leading-tight text-white m-0 mb-3.5">
          Interested in the future of recruitment operations?
        </h2>

        <p className="font-body text-[15px] text-white/42 m-0 mb-8 max-w-[560px] mx-auto">
          Connect with TRUEVERA and follow the journey as we build the operating system for modern recruitment agencies.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 w-full sm:w-auto items-center">
          <Link href="/contact" className="font-body text-[12px] font-semibold text-navy bg-gold p-[9px_20px] rounded-[6px] no-underline hover:brightness-110 transition-all duration-200 tracking-[0.3px] text-center w-full sm:w-auto">
            Book Demo
          </Link>
          <Link href="/contact" className="font-body text-[12px] font-semibold text-white bg-transparent border border-white/20 p-[9px_20px] rounded-[6px] no-underline hover:border-white/50 transition-all duration-200 tracking-[0.3px] text-center w-full sm:w-auto">
            Contact Us
          </Link>
        </div>
      </AnimateOnScroll>
    </section>
  );
}

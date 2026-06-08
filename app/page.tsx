import type { Metadata } from "next";
import { Search, Network, AlertTriangle, TrendingUp } from "lucide-react";
import Link from "next/link";
import Hero from "./Hero";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: 'TRUEVERA — The Operating System for Recruitment Agencies',
  description: 'A unified platform designed to automate workflows, streamline operations, and help recruitment agencies scale smarter.',
  alternates: {
    canonical: 'https://truevera.com'
  }
};

export default function Home() {
  return (
    <div className="bg-navy min-h-screen">
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <WhySection />
      <PlatformVisionSection />
      <FinalCtaSection />
    </div>
  );
}

/* ─── Helpers ────────────────────────────────────────────────── */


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
    <h2 className={`font-display text-[30px] font-semibold leading-normal text-white m-0 ${className}`}>
      {children}
    </h2>
  );
}

function SectionSubtext({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`font-body text-[14px] text-white/42 leading-relaxed m-0 ${className}`}>
      {children}
    </p>
  );
}

/* ─── Problem Section ────────────────────────────────────────── */

const problemCards = [
  {
    Icon: Search,
    title: "Manual Candidate Screening",
    text: "Recruiters spend hours filtering and shortlisting candidates manually.",
  },
  {
    Icon: Network,
    title: "Disconnected Workflows",
    text: "Teams switch between multiple tools for hiring, coordination, and reporting.",
  },
  {
    Icon: AlertTriangle,
    title: "Operational Bottlenecks",
    text: "Repetitive admin tasks reduce recruiter productivity and efficiency.",
  },
  {
    Icon: TrendingUp,
    title: "Scaling Challenges",
    text: "Growing agencies struggle to manage operations efficiently at scale.",
  },
];

function ProblemSection() {
  return (
    <>
      <section className="bg-navy-light p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
        {/* ── Top content ── */}
        <AnimateOnScroll delay={0}>
          <div className="mb-10">
            <GoldDivider />
            <SectionLabel>The Problem</SectionLabel>
            <SectionH2 className="max-w-[540px] mb-2.5">
              Recruitment agencies are managing too many disconnected processes.
            </SectionH2>
            <SectionSubtext className="max-w-[500px]">
              Manual workflows, repetitive operational tasks, and disconnected
              tools slow down productivity and make scaling harder.
            </SectionSubtext>
          </div>
        </AnimateOnScroll>

        {/* ── Card Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {problemCards.map(({ Icon, title, text }, idx) => (
            <AnimateOnScroll key={title} delay={idx * 100}>
              <ProblemCard Icon={Icon} title={title} text={text} />
            </AnimateOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}

function ProblemCard({
  Icon,
  title,
  text,
}: {
  Icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="bg-navy border border-white/8 rounded-xl p-6 hover:border-gold/20 transition-all duration-200">
      {/* Icon box */}
      <div className="w-9 h-9 rounded-lg bg-gold/8 border border-gold/18 flex items-center justify-center mb-3.5 shrink-0">
        <Icon size={16} color="#C9A84C" strokeWidth={1.8} />
      </div>

      {/* Card title */}
      <h3 className="font-display text-[14px] font-semibold text-white m-0 mb-[7px]">
        {title}
      </h3>

      {/* Card text */}
      <p className="font-body text-[13px] text-white/42 leading-relaxed m-0">
        {text}
      </p>
    </div>
  );
}

/* ─── Solution Section ───────────────────────────────────────── */

const featureCards = [
  {
    num: "01",
    title: "Candidate Management",
    text: "Track and manage candidate pipelines from a centralized dashboard.",
  },
  {
    num: "02",
    title: "AI Screening",
    text: "Automate candidate evaluation and shortlist matching profiles faster.",
  },
  {
    num: "03",
    title: "Interview Coordination",
    text: "Streamline interview scheduling and communication workflows.",
  },
  {
    num: "04",
    title: "Workflow Automation",
    text: "Reduce repetitive manual tasks across recruitment operations.",
  },
  {
    num: "05",
    title: "Recruitment Analytics",
    text: "Monitor productivity, hiring pipelines, and operational performance.",
  },
  {
    num: "06",
    title: "Operational Dashboard",
    text: "Access all recruitment workflows from a single unified platform.",
  },
];

function SolutionSection() {
  return (
    <>
      <section className="bg-navy p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
        {/* ── Top content ── */}
        <AnimateOnScroll delay={0}>
          <div className="mb-10">
            <GoldDivider />
            <SectionLabel>The Platform</SectionLabel>
            <SectionH2 className="max-w-[540px] mb-2.5">
              One Platform. Smarter Workflows.
            </SectionH2>
            <SectionSubtext className="max-w-[500px]">
              TRUEVERA brings recruitment operations into one unified system
              powered by intelligent automation.
            </SectionSubtext>
          </div>
        </AnimateOnScroll>

        {/* ── 3×2 Feature Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px]">
          {featureCards.map(({ num, title, text }, idx) => (
            <AnimateOnScroll key={num} delay={idx * 100}>
              <FeatureCard num={num} title={title} text={text} />
            </AnimateOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}

function FeatureCard({
  num,
  title,
  text,
}: {
  num: string;
  title: string;
  text: string;
}) {
  return (
    <div className="bg-navy-light border border-white/[0.07] rounded-xl p-[22px] hover:border-gold/30 hover:-translate-y-[2px] transition-all duration-200 cursor-default">
      {/* Number label */}
      <p className="font-body text-[10px] text-gold font-semibold tracking-[1px] m-0 mb-2.5">
        {num}
      </p>

      {/* Card title */}
      <h3 className="font-display text-[13px] font-semibold text-white m-0 mb-[7px]">
        {title}
      </h3>

      {/* Card text */}
      <p className="font-body text-[12px] text-white/38 leading-relaxed m-0">
        {text}
      </p>
    </div>
  );
}

/* ─── Why TRUEVERA Section ────────────────────────────────────── */

const whyBlocks = [
  {
    num: "01",
    title: "Automate More",
    text: "Reduce repetitive manual work and improve operational efficiency across your entire recruitment process.",
  },
  {
    num: "02",
    title: "Operate Smarter",
    text: "Centralize recruitment workflows into one connected system — no more switching between tools.",
  },
  {
    num: "03",
    title: "Scale Faster",
    text: "Help recruitment teams grow without operational chaos through streamlined infrastructure.",
  },
];

function WhySection() {
  return (
    <>
      <section className="bg-navy-light p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
        {/* ── Top content ── */}
        <AnimateOnScroll delay={0}>
          <div className="mb-9">
            <GoldDivider />
            <SectionLabel>Why TRUEVERA</SectionLabel>
            <SectionH2 className="mb-9">
              Built for modern recruitment teams.
            </SectionH2>
          </div>
        </AnimateOnScroll>

        {/* ── Connected 3-block card ── */}
        <div className="border border-white/8 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-3">
          {whyBlocks.map(({ num, title, text }, idx) => (
            <WhyBlock
              key={num}
              num={num}
              title={title}
              text={text}
              delay={idx * 150}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function WhyBlock({
  num,
  title,
  text,
  delay,
}: {
  num: string;
  title: string;
  text: string;
  delay: number;
}) {
  return (
    <AnimateOnScroll delay={delay} className="h-full">
      <div className={`bg-navy p-8 md:p-[32px_28px] border-b border-white/[0.08] last:border-b-0 md:border-b-0 md:border-r md:border-white/[0.08] md:last:border-r-0 h-full`}>
        {/* Number */}
        <p className="font-body text-[11px] text-gold font-bold tracking-[1.5px] uppercase m-0 mb-3.5">
          {num}
        </p>

        {/* Title */}
        <h3 className="font-display text-[18px] font-bold text-white m-0 mb-2.5">
          {title}
        </h3>

        {/* Text */}
        <p className="font-body text-[13px] text-white/42 leading-[1.7] m-0">
          {text}
        </p>
      </div>
    </AnimateOnScroll>
  );
}

/* ─── Platform Vision Section ────────────────────────────────── */

function PlatformVisionSection() {
  return (
    <>
      <section className="bg-[#060B18] p-[60px_20px] md:p-[80px_44px] border-b border-white/[0.06] text-center">
        <AnimateOnScroll delay={0}>
          {/* Decorative lines */}
          <div className="flex justify-center gap-3 mb-9 items-center">
            <span className="block w-10 sm:w-[60px] h-[2px] bg-gold/50" />
            <span className="block w-6 sm:w-8 h-[2px] bg-gold/25" />
            <span className="block w-3 sm:w-4 h-[2px] bg-gold/12" />
          </div>

          {/* Headline */}
          <h2 className="font-display text-[26px] md:text-[32px] font-bold leading-normal text-white max-w-[560px] mx-auto mb-5">
            Built for the{" "}
            <span className="text-gold">future</span>{" "}
            of recruitment operations.
          </h2>

          {/* Body */}
          <p className="font-body text-[15px] text-white/42 max-w-[580px] mx-auto leading-[1.8]">
            TRUEVERA is building an AI-native operating system designed to help
            recruitment agencies automate workflows, improve efficiency, and scale
            smarter through connected operational infrastructure.
          </p>
        </AnimateOnScroll>
      </section>
    </>
  );
}

/* ─── Final CTA Section ──────────────────────────────────────── */

function FinalCtaSection() {
  return (
    <>
      <section className="bg-navy p-[60px_20px] md:p-[90px_44px] text-center">
        <AnimateOnScroll delay={0}>
          {/* Gold divider */}
          <div className="w-8 h-[2px] bg-gold mx-auto mb-5" />

          {/* Headline */}
          <h2 className="font-display text-[26px] md:text-[34px] font-bold leading-normal text-white m-0 mb-3.5">
            Ready to modernize your recruitment operations?
          </h2>

          {/* Subtext */}
          <p className="font-body text-[15px] text-white/42 max-w-[580px] mx-auto m-0 mb-8">
            Join the next generation of recruitment agencies building smarter
            operational systems.
          </p>

          {/* CTA button */}
          <div className="flex flex-col md:flex-row justify-center gap-3 w-full md:w-auto items-center">
            <Link
              href="/contact"
              className="w-full md:w-auto font-body text-[14px] font-semibold text-navy bg-gold p-[12px_28px] rounded-[6px] no-underline hover:brightness-110 transition-all duration-200 tracking-[0.3px]"
            >
              Book Demo
            </Link>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  );
}

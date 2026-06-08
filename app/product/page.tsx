import type { Metadata } from "next";
import Link from "next/link";
import ProductHero from "./ProductHero";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: 'Platform',
  description: 'One platform for complete recruitment operations. Candidate management, AI screening, interview coordination, and workflow automation.',
  alternates: {
    canonical: 'https://truevera.com/product'
  }
}

export default function ProductPage() {
  return (
    <div className="bg-navy min-h-screen">
      <ProductHero />
      <PlatformOverviewSection />
      <PlatformWorkflowSection />
      <DashboardPreviewSection />
      <WhyTrueVeraSection />
      <ProductVisionSection />
      <ProductCtaSection />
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

/* ─── Platform Overview ──────────────────────────────────────── */

const platformModules = [
  { num: "01", title: "Candidate Management", text: "Manage candidate pipelines, profiles, and hiring workflows from one dashboard." },
  { num: "02", title: "AI Screening", text: "Automatically evaluate and shortlist candidates based on job requirements and workflow criteria." },
  { num: "03", title: "Interview Coordination", text: "Simplify interview scheduling, communication, and workflow tracking." },
  { num: "04", title: "Workflow Automation", text: "Reduce repetitive operational tasks with intelligent workflow automation." },
  { num: "05", title: "Recruitment Analytics", text: "Track operational performance, hiring activity, and workflow efficiency." },
  { num: "06", title: "Agency Operations Dashboard", text: "Access recruitment workflows, reporting, and operational visibility in one place." }
];

function PlatformOverviewSection() {
  return (
    <>
      <section className="bg-navy-light p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
        <AnimateOnScroll delay={0}>
          <GoldDivider />
          <SectionLabel>The Platform</SectionLabel>
          <SectionH2 className="max-w-[540px] mb-2.5">
            Everything recruitment teams need — in one unified system.
          </SectionH2>
          <SectionSubtext className="max-w-[500px] mb-10">
            TRUEVERA connects recruitment workflows, operational processes, and intelligent automation into a centralized platform built for modern agencies.
          </SectionSubtext>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px]">
          {platformModules.map(({ num, title, text }, idx) => (
            <AnimateOnScroll key={num} delay={idx * 100}>
              <div className="bg-navy border border-white/[0.07] rounded-xl p-[22px] hover:border-gold/30 hover:-translate-y-[2px] transition-all duration-200 cursor-default">
                <p className="font-body text-[10px] text-gold font-semibold tracking-[1px] m-0 mb-2.5">
                  {num}
                </p>
                <h3 className="font-display text-[13px] font-semibold text-white m-0 mb-[7px]">
                  {title}
                </h3>
                <p className="font-body text-[12px] text-white/38 leading-relaxed m-0">
                  {text}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}

/* ─── Platform Workflow Section ──────────────────────────────── */

const workflowSteps = [
  { num: "01", title: "Integration", text: "Sync job postings and applicant pipelines." },
  { num: "02", title: "Sourcing", text: "Pull candidate profiles from multiple sources." },
  { num: "03", title: "Screening", text: "Evaluate candidates with AI matching." },
  { num: "04", title: "Scheduling", text: "Coordinate and confirm interview slots." },
  { num: "05", title: "Placement", text: "Finalize placements with analytics." }
];

function PlatformWorkflowSection() {
  return (
    <>
      <section className="bg-navy p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
        <AnimateOnScroll delay={0}>
          <GoldDivider />
          <SectionLabel>Hiring Flow</SectionLabel>
          <SectionH2 className="mb-2.5">Platform Workflow</SectionH2>
          <SectionSubtext className="max-w-[500px] mb-[50px]">
            How TRUEVERA connects recruitment operations from sourcing to placement.
          </SectionSubtext>
        </AnimateOnScroll>

        <div className="flex flex-col md:flex-row md:items-stretch gap-2 md:gap-4">
          {workflowSteps.map(({ num, title, text }, idx) => (
            <AnimateOnScroll key={num} delay={idx * 150} className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 md:flex-1 h-full">
                <div className="flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-0 bg-navy-light border border-white/5 rounded-lg p-4 md:p-5 flex-1 min-h-[150px] h-full">
                  <span className="w-9 h-9 md:w-8 md:h-8 rounded-full flex items-center justify-center bg-gold/15 text-gold font-bold text-[12px] md:mb-3 shrink-0">
                    {num}
                  </span>
                  <div className="flex-1">
                    <h4 className="font-display font-semibold text-[14px] text-white m-0 md:mb-1.5">
                      {title}
                    </h4>
                    <p className="font-body text-[12px] text-white/40 m-0">
                      {text}
                    </p>
                  </div>
                </div>
                {idx < workflowSteps.length - 1 && (
                  <div className="flex items-center justify-center shrink-0 w-6 h-6 md:w-auto md:h-auto rotate-90 md:rotate-0 my-2 md:my-0 text-white/15">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>
    </>
  );
}

/* ─── Dashboard Preview Section ──────────────────────────────── */

function DashboardPreviewSection() {
  return (
    <>
      {/* Stat cards 2x2 grid visible ONLY below 480px */}
      <section className="bg-navy-light p-[48px_20px] border-b border-white/[0.06] block min-[480px]:hidden">
        <AnimateOnScroll delay={0}>
          <GoldDivider />
          <SectionLabel>Dashboard Overview</SectionLabel>
          <SectionH2 className="mb-2.5">Key Metrics</SectionH2>
          <SectionSubtext className="mb-6">
            Access high-level operations performance indicators.
          </SectionSubtext>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Active Jobs", value: "24" },
              { label: "Candidates", value: "186" },
              { label: "Interviews", value: "11" },
              { label: "Avg Score", value: "7.8" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-navy border border-white/5 rounded-lg p-4 flex flex-col justify-center">
                <span className="font-body text-[10px] text-white/30 mb-1 uppercase tracking-wider">
                  {label}
                </span>
                <span className="font-display text-[22px] font-bold text-white leading-none">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </AnimateOnScroll>
      </section>

      {/* Wide Dashboard Preview visible ONLY above 480px */}
      <section className="bg-navy-light p-[72px_44px] border-b border-white/[0.06] hidden min-[480px]:block">
        <AnimateOnScroll delay={0}>
          <GoldDivider />
          <SectionLabel>Dashboard</SectionLabel>
          <SectionH2 className="mb-2.5">Unified Platform Preview</SectionH2>
          <SectionSubtext className="max-w-[500px] mb-10">
            Operational visibility across jobs, pipelines, and real-time candidate activity.
          </SectionSubtext>

          <div className="bg-navy border border-white/10 rounded-xl overflow-hidden">
            {/* macOS Top Bar */}
            <div className="bg-[#111827] p-3 border-b border-white/6 flex items-center gap-3">
              <div className="flex gap-[6px]">
                {(["#FF5F57", "#FEBC2E", "#28C840"] as const).map((color) => (
                  <span key={color} className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: color }} />
                ))}
              </div>
              <span className="font-body text-[10px] text-white/30 tracking-[1.5px] uppercase">TRUEVERA — Operations Hub</span>
            </div>

            {/* Mockup Dashboard Content */}
            <div className="grid grid-cols-1 md:grid-cols-[2.2fr_1fr] bg-navy">
              {/* Left Column: Job Table */}
              <div className="p-6 border-b md:border-b-0 md:border-r border-white/6">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-display text-[12px] font-bold text-white m-0">Active Job Mandates</h4>
                  <span className="font-body text-[9px] text-gold bg-gold/15 p-[2px_8px] rounded-full">4 Active</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left font-body text-[11px]">
                    <thead>
                      <tr>
                        <th className="text-white/30 font-medium p-[8px_12px] border-b border-white/6">Job Title</th>
                        <th className="text-white/30 font-medium p-[8px_12px] border-b border-white/6">Department</th>
                        <th className="text-white/30 font-medium p-[8px_12px] border-b border-white/6">Applicants</th>
                        <th className="text-white/30 font-medium p-[8px_12px] border-b border-white/6">Stage</th>
                        <th className="text-white/30 font-medium p-[8px_12px] border-b border-white/6 hidden md:table-cell">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { title: "Senior iOS Engineer", dept: "Engineering", count: "18", stage: "Interviews", status: "Active", statusColor: "#C9A84C" },
                        { title: "Product Designer", dept: "Design", count: "12", stage: "Screening", status: "Active", statusColor: "#C9A84C" },
                        { title: "Senior React Dev", dept: "Engineering", count: "24", stage: "Shortlisted", status: "Closing", statusColor: "#E11D48" },
                        { title: "Lead Product Manager", dept: "Product", count: "9", stage: "Applied", status: "Active", statusColor: "#C9A84C" }
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-white/[0.02] transition-colors duration-150">
                          <td className="font-semibold text-white p-[10px_12px] border-b border-white/5">{row.title}</td>
                          <td className="text-white/60 p-[10px_12px] border-b border-white/5">{row.dept}</td>
                          <td className="text-white/60 p-[10px_12px] border-b border-white/5">{row.count}</td>
                          <td className="text-white/60 p-[10px_12px] border-b border-white/5">{row.stage}</td>
                          <td className="text-white/60 p-[10px_12px] border-b border-white/5 hidden md:table-cell">
                            <span className="inline-block w-1.5 h-1.5 rounded-full mr-1.5" style={{ background: row.statusColor }} />
                            {row.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column: Activity Feed */}
              <div className="p-6 bg-[#0B1120]">
                <h4 className="font-display text-[12px] font-bold text-white m-0 mb-4">Live Activity Log</h4>
                <div className="flex flex-col gap-4">
                  {[
                    { time: "Just now", text: "AI matching completed for 12 applicants" },
                    { time: "10m ago", text: "R. Sharma moved to Shortlisted stage" },
                    { time: "42m ago", text: "Interview slot confirmed with A. Kapoor" },
                    { time: "2h ago", text: "New role 'Product Designer' created" }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex flex-col items-center pt-1">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      </div>
                      <div className="flex-1">
                        <p className="font-body text-[11px] text-white/70 m-0 mb-0.5 leading-snug">{item.text}</p>
                        <span className="font-body text-[9px] text-white/30">{item.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </section>
    </>
  );
}

/* ─── Why TRUEVERA Section ────────────────────────────────────── */

const whyProductBlocks = [
  { num: "01", title: "Unmatched Speed", text: "Process and screen candidate lists in seconds with automated pipelines." },
  { num: "02", title: "Unified Platform", text: "Connect sourcing, scheduling, screening, and operations under one hood." },
  { num: "03", title: "Enterprise Scale", text: "Maintain perfect operational visibility and compliance as your agency scales." }
];

function WhyTrueVeraSection() {
  return (
    <>
      <section className="bg-navy-light p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
        <GoldDivider />
        <SectionLabel>Why TRUEVERA</SectionLabel>
        <SectionH2 className="mb-9">Built for operational excellence.</SectionH2>

        <div className="border border-white/8 rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-3">
          {whyProductBlocks.map(({ num, title, text }) => (
            <div key={num} className="bg-navy p-8 md:p-[32px_28px] border-b border-white/[0.08] last:border-b-0 md:border-b-0 md:border-r md:border-white/[0.08] md:last:border-r-0">
              <span className="font-body text-[11px] text-gold font-bold tracking-[1.5px] uppercase block mb-3.5">
                {num}
              </span>
              <h3 className="font-display text-[18px] font-bold text-white m-0 mb-2.5">
                {title}
              </h3>
              <p className="font-body text-[13px] text-white/42 leading-[1.7] m-0">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

/* ─── Future Vision Section ────────────────────────────────── */

function ProductVisionSection() {
  return (
    <>
      <section className="bg-[#060B18] p-[60px_20px] md:p-[80px_44px] border-b border-white/[0.06] text-center">
        {/* Decorative lines */}
        <div className="flex justify-center gap-3 mb-9 items-center">
          <span className="block w-10 sm:w-[60px] h-[2px] bg-gold/50" />
          <span className="block w-6 sm:w-8 h-[2px] bg-gold/25" />
          <span className="block w-3 sm:w-4 h-[2px] bg-gold/12" />
        </div>

        <h2 className="font-display text-[26px] md:text-[32px] font-bold leading-normal text-white max-w-[560px] mx-auto mb-5">
          Building the <span className="text-gold">future infrastructure</span> for recruitment agencies.
        </h2>

        <p className="font-body text-[15px] text-white/42 max-w-[580px] mx-auto leading-[1.8]">
          TRUEVERA is building an AI-native operating system focused on helping recruitment agencies modernize operations, improve efficiency, and scale through connected workflow infrastructure.
        </p>
      </section>
    </>
  );
}

/* ─── Product CTA Section ───────────────────────────────────── */

function ProductCtaSection() {
  return (
    <>
      <section className="bg-navy p-[60px_20px] md:p-[90px_44px] text-center">
        <div className="w-8 h-[2px] bg-gold mx-auto mb-5" />

        <h2 className="font-display text-[26px] md:text-[34px] font-bold leading-normal text-white m-0 mb-3.5">
          Ready to simplify recruitment operations?
        </h2>

        <p className="font-body text-[15px] text-white/42 max-w-[580px] mx-auto m-0 mb-8">
          See how TRUEVERA can help recruitment teams automate workflows and operate more efficiently.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-3 w-full md:w-auto items-center">
          <Link
            href="/contact"
            className="w-full md:w-auto font-body text-[14px] font-semibold text-navy bg-gold p-[12px_28px] rounded-[6px] no-underline hover:brightness-110 transition-all duration-200 tracking-[0.3px]"
          >
            Book Demo
          </Link>
        </div>
      </section>
    </>
  );
}

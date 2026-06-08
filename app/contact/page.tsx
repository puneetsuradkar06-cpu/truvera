import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import ContactHero from "./ContactHero";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Connect with TRUEVERA. Let us talk recruitment operations and explore how we can help your agency scale smarter.',
  alternates: {
    canonical: 'https://truevera.com/contact'
  }
}

export default function ContactPage() {
  return (
    <div className="bg-navy min-h-screen">
      <ContactHero />
      <ContactFormSection />
      <WhyConnectSection />
      <ContactInfoCta />
    </div>
  );
}

/* ─── Contact Form Section ───────────────────────────────────── */

function ContactFormSection() {
  return (
    <section className="bg-navy p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
      <AnimateOnScroll delay={0}>
        <ContactForm />
      </AnimateOnScroll>
    </section>
  );
}

/* ─── Why Connect Section ────────────────────────────────────── */

const whyConnectBlocks = [
  {
    num: "01",
    title: "Collaborative Development",
    text: "Work directly with our product team to design custom workflows for your agency's unique needs.",
  },
  {
    num: "02",
    title: "Early Product Pilots",
    text: "Get first-look access to cutting-edge AI features and pilot program integrations.",
  },
  {
    num: "03",
    title: "Dedicated Onboarding",
    text: "Benefit from white-glove setup support, data migration, and team training resources.",
  },
];

function WhyConnectSection() {
  return (
    <section className="bg-navy-light p-[48px_20px] md:p-[72px_44px] border-b border-white/[0.06]">
      <div className="text-center mb-10">
        <div className="w-8 h-[2px] bg-gold mx-auto mb-3.5" />
        <p className="font-body text-[11px] text-gold tracking-[2px] uppercase m-0 mb-3">
          Partnership
        </p>
        <h2 className="font-display text-[26px] md:text-[30px] font-semibold text-white m-0">
          Why connect with us?
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {whyConnectBlocks.map(({ num, title, text }, idx) => (
          <AnimateOnScroll key={num} delay={idx * 150} className="h-full">
            <div className="bg-navy border border-white/[0.08] rounded-xl p-6 h-full transition-all duration-200 hover:border-gold/20">
              <span className="font-body text-[11px] text-gold font-bold tracking-[1.5px] uppercase block mb-3.5">
                {num}
              </span>
              <h3 className="font-display text-[16px] font-bold text-white m-0 mb-2">
                {title}
              </h3>
              <p className="font-body text-[13px] text-white/42 leading-[1.65] m-0">
                {text}
              </p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
}

/* ─── Final Info/CTA Section ─────────────────────────────────── */

function ContactInfoCta() {
  return (
    <section className="bg-navy-dark p-[48px_20px] md:p-[80px_44px] text-center">
      <AnimateOnScroll delay={0}>
        <div className="w-8 h-[2px] bg-gold mx-auto mb-5" />

        <h2 className="font-display text-[24px] md:text-[30px] font-bold leading-tight text-white m-0 mb-3.5">
          Direct Inquiry
        </h2>

        <p className="font-body text-[15px] text-white/42 m-0 mb-6 max-w-[560px] mx-auto">
          For general inquiries, partnership proposals, or media questions, please feel free to reach out to us directly.
        </p>

        <a
          href="mailto:hello@truevera.com"
          className="font-body text-[16px] font-bold text-gold hover:text-white transition-colors duration-200"
        >
          hello@truevera.com
        </a>
      </AnimateOnScroll>
    </section>
  );
}

"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    agencySize: "",
    message: "",
    interests: [] as string[],
  });

  const handleCheckboxChange = (interest: string) => {
    setFormData((prev) => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-navy-light border border-white/[0.08] rounded-xl p-8 md:p-12 text-center max-w-2xl mx-auto flex flex-col items-center">
        <CheckCircle className="w-16 h-16 text-gold mb-6 animate-pulse" />
        <h3 className="font-display text-[24px] font-bold text-white mb-3">
          Message Received
        </h3>
        <p className="font-body text-[14px] text-white/50 leading-relaxed max-w-md mb-8">
          Thank you for reaching out, {formData.firstName}. We have received your request and our team will get in touch with you within 24 hours to set up your demo.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              firstName: "",
              lastName: "",
              email: "",
              company: "",
              agencySize: "",
              message: "",
              interests: [],
            });
          }}
          className="font-body text-[12px] font-semibold text-navy bg-gold p-[9px_20px] rounded-[6px] hover:brightness-110 transition-all duration-200 tracking-[0.3px]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-navy-light border border-white/[0.08] rounded-xl p-[24px_20px] md:p-10 max-w-2xl mx-auto flex flex-col gap-5"
    >
      {/* Name Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="font-body text-[10px] text-white/50 tracking-[1.5px] uppercase block mb-2 font-semibold">
            First Name
          </label>
          <input
            type="text"
            required
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            placeholder="John"
            className="w-full bg-navy border border-white/10 rounded-[6px] p-3 text-[14px] font-body text-white focus:outline-none focus:border-gold transition-colors duration-200"
          />
        </div>
        <div>
          <label className="font-body text-[10px] text-white/50 tracking-[1.5px] uppercase block mb-2 font-semibold">
            Last Name
          </label>
          <input
            type="text"
            required
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            placeholder="Doe"
            className="w-full bg-navy border border-white/10 rounded-[6px] p-3 text-[14px] font-body text-white focus:outline-none focus:border-gold transition-colors duration-200"
          />
        </div>
      </div>

      {/* Work Email */}
      <div>
        <label className="font-body text-[10px] text-white/50 tracking-[1.5px] uppercase block mb-2 font-semibold">
          Work Email
        </label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="john@company.com"
          className="w-full bg-navy border border-white/10 rounded-[6px] p-3 text-[14px] font-body text-white focus:outline-none focus:border-gold transition-colors duration-200"
        />
      </div>

      {/* Company Name & Agency Size */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="font-body text-[10px] text-white/50 tracking-[1.5px] uppercase block mb-2 font-semibold">
            Company Name
          </label>
          <input
            type="text"
            required
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Recruiters Inc."
            className="w-full bg-navy border border-white/10 rounded-[6px] p-3 text-[14px] font-body text-white focus:outline-none focus:border-gold transition-colors duration-200"
          />
        </div>
        <div>
          <label className="font-body text-[10px] text-white/50 tracking-[1.5px] uppercase block mb-2 font-semibold">
            Agency Size
          </label>
          <select
            required
            value={formData.agencySize}
            onChange={(e) => setFormData({ ...formData, agencySize: e.target.value })}
            className="w-full bg-navy border border-white/10 rounded-[6px] p-3 text-[14px] font-body text-white focus:outline-none focus:border-gold transition-colors duration-200 appearance-none cursor-pointer"
          >
            <option value="" disabled className="text-white/30">
              Select Size
            </option>
            <option value="1-10">1-10 employees</option>
            <option value="11-50">11-50 employees</option>
            <option value="51-200">51-200 employees</option>
            <option value="201+">201+ employees</option>
          </select>
        </div>
      </div>

      {/* Checkbox Grid - collapsing from 2 cols to 1 below 768px (md) */}
      <div>
        <label className="font-body text-[10px] text-white/50 tracking-[1.5px] uppercase block mb-3 font-semibold">
          What are you interested in?
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "Workflow Automation",
            "Pipeline Centralization",
            "Custom AI Integration",
            "Operational Infrastructure",
          ].map((interest) => (
            <label
              key={interest}
              className="flex items-center gap-3 cursor-pointer select-none bg-navy/40 border border-white/5 p-3 rounded-[6px] hover:border-white/10 transition-colors duration-200"
            >
              <input
                type="checkbox"
                checked={formData.interests.includes(interest)}
                onChange={() => handleCheckboxChange(interest)}
                className="w-4 h-4 rounded border-white/20 text-gold focus:ring-0 focus:ring-offset-0 bg-navy cursor-pointer accent-gold"
              />
              <span className="font-body text-[13px] text-white/70">
                {interest}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Help textarea */}
      <div>
        <label className="font-body text-[10px] text-white/50 tracking-[1.5px] uppercase block mb-2 font-semibold">
          How can we help?
        </label>
        <textarea
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about your agency and operational challenges..."
          className="w-full bg-navy border border-white/10 rounded-[6px] p-3 text-[14px] font-body text-white focus:outline-none focus:border-gold transition-colors duration-200 resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full font-body text-[12px] font-semibold text-navy bg-gold p-[12px_20px] rounded-[6px] hover:brightness-110 transition-all duration-200 tracking-[0.3px] text-center cursor-pointer mt-2"
      >
        Submit Request
      </button>
    </form>
  );
}

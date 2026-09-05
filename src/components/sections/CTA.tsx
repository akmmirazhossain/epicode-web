"use client";

import React, { useState } from "react";
import { Link2, Mail, ArrowRight, Lock, Clock, ShieldCheck, CheckCircle2, Loader2, AlertCircle, MessageSquare } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

export function CTA() {
  const [referenceUrl, setReferenceUrl] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === "submitting") return;

    setStatus("submitting");
    setFeedbackMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, referenceUrl, details }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setFeedbackMessage(
          data.message || "Inquiry sent to hi@epicodeit.com! We will review and follow up within 3 days."
        );
        setReferenceUrl("");
        setEmail("");
        setDetails("");
        setTimeout(() => {
          setStatus("idle");
          setFeedbackMessage("");
        }, 8000);
      } else {
        setStatus("error");
        setFeedbackMessage(
          data.error || "Could not dispatch email. You can also write to us directly at hi@epicodeit.com."
        );
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setStatus("error");
      setFeedbackMessage(
        "Network error sending request. Please reach out directly to hi@epicodeit.com."
      );
    }
  };

  const inspirationChips = [
    "Food Delivery Platform",
    "E-commerce Storefront",
    "Mobile Banking",
  ];

  return (
    <section className="py-16 sm:py-24 md:py-32 relative overflow-hidden bg-black" id="contact">
      {/* Background Glows (Static) */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(ellipse_at_center,_rgba(25,167,206,0.16)_0%,_rgba(20,108,148,0.08)_40%,_transparent_70%)] blur-[140px] pointer-events-none z-0" />
      <div className="absolute right-10 top-12 w-[400px] h-[400px] bg-[radial-gradient(circle,_rgba(94,212,253,0.12)_0%,_transparent_65%)] blur-[100px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative max-w-4xl mx-auto rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-10 md:p-14 bg-gradient-to-b from-[#141b22]/80 via-[#0e141a]/90 to-[#0a0f13]/95 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_20px_70px_rgba(0,0,0,0.9),0_0_50px_rgba(25,167,206,0.15)] overflow-hidden">
          {/* Inner Highlight Glow */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[450px] h-[220px] bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-transparent to-cyan-400/[0.03] pointer-events-none" />

          <div className="relative z-10 text-center flex flex-col items-center">
            {/* Headline */}
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-3 sm:mb-4 max-w-2xl">
              Want to have a website or app of your own?
            </h2>

            {/* Subheadline */}
            <p className="text-on-surface-variant text-sm sm:text-base lg:text-lg font-normal leading-relaxed max-w-2xl mb-8 sm:mb-10 text-white/70">
              Share your reference URL and email. Our engineering leads will review the architecture and send a technical scope and quote within 3 days.
            </p>

            {/* Interactive Form */}
            <form onSubmit={handleSubmit} className="w-full max-w-2xl flex flex-col gap-4">
              <div className="p-2 sm:p-2.5 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl shadow-inner flex flex-col gap-2.5 focus-within:border-primary/50 transition-all duration-300">
                {/* Reference URL Input */}
                <div className="flex items-center gap-3 px-4 py-1 rounded-xl bg-[#0A0A0A] border border-[#333333] focus-within:border-cyan-500 focus-within:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all">
                  <Link2 className="w-5 h-5 text-primary shrink-0" />
                  <Input
                    type="text"
                    value={referenceUrl}
                    onChange={(e) => setReferenceUrl(e.target.value)}
                    placeholder="A website/app just like... (e.g. chaldal.com, daraz.com.bd, or your competitor)"
                    className="border-0 bg-transparent px-0 py-2 focus:ring-0 focus:border-0 shadow-none text-sm sm:text-base placeholder:text-white/40"
                  />
                </div>

                {/* Email Input */}
                <div className="flex items-center gap-3 px-4 py-1 rounded-xl bg-[#0A0A0A] border border-[#333333] focus-within:border-cyan-500 focus-within:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    className="border-0 bg-transparent px-0 py-2 focus:ring-0 focus:border-0 shadow-none text-sm sm:text-base placeholder:text-white/40"
                  />
                </div>

                {/* Project Details Textarea */}
                <div className="flex items-start gap-3 px-4 py-2 rounded-xl bg-[#0A0A0A] border border-[#333333] focus-within:border-cyan-500 focus-within:shadow-[0_0_15px_rgba(34,211,238,0.15)] transition-all">
                  <MessageSquare className="w-5 h-5 text-primary shrink-0 mt-2.5" />
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Project details (optional) — budget range, timeline, key features, or anything else that'll help us scope this accurately"
                    className="w-full bg-transparent border-0 focus:ring-0 focus:outline-none shadow-none text-sm sm:text-base placeholder:text-white/40 resize-y min-h-[80px] py-2"
                    rows={3}
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="default"
                  size="lg"
                  disabled={status === "submitting"}
                  className="w-full gap-2.5 rounded-xl font-semibold shadow-[0_8px_25px_rgba(25,167,206,0.35)] hover:shadow-[0_12px_32px_rgba(25,167,206,0.55)] cursor-pointer mt-1"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending to hi@epicodeit.com...</span>
                    </>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Delivered!</span>
                    </>
                  ) : (
                    <>
                      <span>Request a Quote</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </div>

              {/* Inspiration Chips */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
                <span className="text-white/40 font-mono text-[11px]">Quick samples:</span>
                {inspirationChips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setDetails(chip)}
                    className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-primary/40 text-white/70 hover:text-white text-[11px] font-mono transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Status Feedback Banner */}
              {feedbackMessage && (
                <div
                  className={`w-full p-3 rounded-xl text-xs sm:text-sm font-mono flex items-center justify-center gap-2 border transition-all animate-in fade-in duration-300 ${
                    status === "success"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                      : "bg-red-500/10 border-red-500/30 text-red-300"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  )}
                  <span>{feedbackMessage}</span>
                </div>
              )}
            </form>

            {/* Trust Micro-Copy */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-mono text-white/50">
              <span className="flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-primary" />
                NDA protected
              </span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                48-hour turnaround
              </span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-primary" />
                No spam ever
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

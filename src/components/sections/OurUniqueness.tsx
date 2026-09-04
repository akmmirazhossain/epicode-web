"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, Verified, Palette, Bot, Activity, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

export function OurUniqueness() {
  const [activeStep, setActiveStep] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      id: "audit",
      badge: "Audit",
      headlineLead: "Analyzes your ecosystem, ",
      headlineHighlight: "finds the upgrade path",
      gradient: "from-primary to-[#5ed4fd]",
      description:
        "We deep-dive into your existing architecture, codebases, and infrastructure to eliminate bottlenecks and blueprint a flawless modernization roadmap.",
    },
    {
      id: "design",
      badge: "Design",
      headlineLead: "Builds on your brand, ",
      headlineHighlight: "not someone else's",
      gradient: "from-secondary to-[#5ed4fd]",
      description:
        "Every interface is tailored from the ground up to amplify your company's distinct DNA, delivering memorable, conversion-driven visual experiences.",
    },
    {
      id: "automate",
      badge: "Automate",
      headlineLead: "Speeds up operations ",
      headlineHighlight: "with AI",
      gradient: "from-amber-300 via-orange-400 to-[#19A7CE]",
      description:
        "We seamlessly inject intelligent automation and predictive agents into your day-to-day stack, drastically cutting manual cycles.",
    },
    {
      id: "partner",
      badge: "Partner",
      headlineLead: "Stays involved ",
      headlineHighlight: "after launch",
      gradient: "from-emerald-400 to-[#5ed4fd]",
      description:
        "Launch day is just step one. We monitor, optimize, and iterate alongside your team with dedicated engineering sprints and 24/7 reliability.",
    },
  ];

  // Scroll listener to update active step based on scroll progression
  useEffect(() => {
    const handleScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollableDistance = rect.height - windowHeight;

      if (totalScrollableDistance <= 0) return;

      const currentScrolled = -rect.top;
      let progress = currentScrolled / totalScrollableDistance;
      progress = Math.max(0, Math.min(0.999, progress));

      const stepCalculated = Math.floor(progress * steps.length);
      setActiveStep(stepCalculated);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [steps.length]);

  return (
    <section className="relative bg-black text-white" id="uniqueness">
      {/* 
        Sticky-Scroll Track Container
        Desktop: min-h-[340vh] allows comfortable sticky dwell time as user scrolls
        Mobile: auto height with stacked layout
      */}
      <div ref={trackRef} className="relative w-full lg:min-h-[340vh]" id="uniqueness-track">
        {/* Sticky Full-Screen Viewport for Desktop / Relative on Mobile */}
        <div className="lg:sticky lg:top-0 min-h-screen w-full flex items-center justify-center overflow-hidden py-16 lg:py-0">
          {/* 
            Fixed Background Atmospheric Radial Glows 
            (Remains fixed and constant across all steps without jumping)
          */}
          <div className="absolute -left-20 top-1/3 w-[550px] h-[550px] bg-[radial-gradient(circle,_rgba(25,167,206,0.28)_0%,_transparent_70%)] blur-[110px] pointer-events-none z-0" />
          <div className="absolute right-10 bottom-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(20,108,148,0.22)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
          <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[radial-gradient(circle,_rgba(94,212,253,0.12)_0%,_transparent_70%)] blur-[90px] pointer-events-none z-0" />


          {/* Main Stage Content */}
          <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10 pt-12 lg:pt-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Column A: Pinned Angled Sticky Phone Mockup */}
              <div className="lg:col-span-6 flex justify-center items-center order-2 lg:order-1 glowbit-phone-wrap select-none">
                <div className="glowbit-phone relative w-[280px] sm:w-[320px] md:w-[340px] h-[500px] sm:h-[540px] md:h-[570px] bg-[#14181d] rounded-[2.8rem] p-3.5 border border-white/15">
                  {/* Glossy reflection */}
                  <div className="absolute inset-0 rounded-[2.8rem] bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none z-30" />

                  {/* Inner Phone Chassis */}
                  <div className="w-full h-full rounded-[2.3rem] bg-[#0c1014] p-4 flex flex-col relative overflow-hidden border border-white/5">
                    {/* Speaker Notch */}
                    <div className="w-20 h-4 bg-black/90 rounded-full mx-auto mb-3 flex items-center justify-center shrink-0 z-20">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#1b232c]" />
                    </div>

                    {/* SCREEN 1: Audit */}
                    <div
                      className={`absolute inset-4 top-10 bottom-4 flex flex-col transition-all duration-500 ${
                        activeStep === 0
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 translate-y-4 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div>
                          <div className="h-2 w-16 bg-primary/40 rounded-full mb-1.5 animate-pulse" />
                          <div className="h-3 w-28 bg-white/20 rounded-full" />
                        </div>
                        <div className="h-4 w-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                        </div>
                      </div>

                      <div className="mt-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                        <div>
                          <div className="h-2 w-24 bg-white/10 rounded-full mb-2" />
                          <div className="h-6 w-16 bg-white/25 rounded-md" />
                          <div className="h-2 w-14 bg-emerald-400/30 rounded-full mt-1.5" />
                        </div>

                        {/* Circular SVG Gauge */}
                        <div className="relative w-14 h-14 flex items-center justify-center">
                          <svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
                            <path
                              className="text-white/10"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3.5"
                            />
                            <path
                              className="text-primary"
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="currentColor"
                              strokeDasharray="98, 100"
                              strokeLinecap="round"
                              strokeWidth="3.5"
                            />
                          </svg>
                          <Verified className="w-4 h-4 text-primary absolute" />
                        </div>
                      </div>

                      <div className="mt-auto pt-2 flex flex-wrap gap-1.5">
                        <div className="h-4 w-14 rounded bg-primary/10 border border-primary/20" />
                        <div className="h-4 w-11 rounded bg-white/5 border border-white/10" />
                        <div className="h-4 w-12 rounded bg-white/5 border border-white/10" />
                        <div className="h-4 w-10 rounded bg-white/5 border border-white/10" />
                      </div>
                    </div>

                    {/* SCREEN 2: Design */}
                    <div
                      className={`absolute inset-4 top-10 bottom-4 flex flex-col transition-all duration-500 ${
                        activeStep === 1
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 translate-y-4 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div>
                          <div className="h-2 w-16 bg-secondary/40 rounded-full mb-1.5 animate-pulse" />
                          <div className="h-3 w-24 bg-white/20 rounded-full" />
                        </div>
                        <div className="h-4 w-8 rounded-full bg-white/10" />
                      </div>

                      <div className="mt-3 p-3 rounded-2xl bg-white/[0.04] border border-white/10">
                        <div className="h-2 w-20 bg-white/10 rounded-full mb-2.5" />
                        <div className="grid grid-cols-4 gap-2">
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-full h-8 rounded-lg bg-[#19A7CE] border border-white/20" />
                            <div className="h-1.5 w-7 bg-white/15 rounded-full mt-0.5" />
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-full h-8 rounded-lg bg-[#146C94] border border-white/20" />
                            <div className="h-1.5 w-7 bg-white/15 rounded-full mt-0.5" />
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-full h-8 rounded-lg bg-[#ffb871] border border-white/20" />
                            <div className="h-1.5 w-7 bg-white/15 rounded-full mt-0.5" />
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-full h-8 rounded-lg bg-[#0F1416] border border-white/20" />
                            <div className="h-1.5 w-7 bg-white/15 rounded-full mt-0.5" />
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-2">
                        <div className="h-2 w-24 bg-white/10 rounded-full" />
                        <div className="h-3.5 w-36 bg-white/25 rounded-full" />
                        <div className="h-2.5 w-28 bg-primary/30 rounded-full" />
                      </div>

                      <div className="mt-auto p-3.5 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/20 backdrop-blur-md shadow-xl">
                        <div className="flex items-center justify-between mb-2">
                          <div className="h-2.5 w-20 bg-white/25 rounded-full" />
                          <Palette className="w-4 h-4 text-primary" />
                        </div>
                        <div className="h-2 w-3/4 bg-white/20 rounded mb-1.5" />
                        <div className="h-2 w-1/2 bg-white/10 rounded" />
                      </div>
                    </div>

                    {/* SCREEN 3: Automate */}
                    <div
                      className={`absolute inset-4 top-10 bottom-4 flex flex-col transition-all duration-500 ${
                        activeStep === 2
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 translate-y-4 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div>
                          <div className="h-2 w-16 bg-amber-400/40 rounded-full mb-1.5 animate-pulse" />
                          <div className="h-3 w-28 bg-white/20 rounded-full" />
                        </div>
                        <div className="h-4 w-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        </div>
                      </div>

                      <div className="mt-3 space-y-2">
                        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                              <Sparkles className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="h-2.5 w-20 bg-white/25 rounded-full mb-1.5" />
                              <div className="h-2 w-24 bg-white/10 rounded-full" />
                            </div>
                          </div>
                          <div className="h-3 w-10 bg-emerald-400/20 border border-emerald-400/30 rounded-full" />
                        </div>

                        <div className="flex justify-center -my-1">
                          <div className="w-0.5 h-3 bg-gradient-to-b from-blue-400 to-amber-400" />
                        </div>

                        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center">
                              <Bot className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="h-2.5 w-22 bg-amber-200/30 rounded-full mb-1.5" />
                              <div className="h-2 w-28 bg-amber-300/20 rounded-full" />
                            </div>
                          </div>
                          <div className="h-3 w-8 bg-amber-300/20 border border-amber-300/30 rounded-full animate-pulse" />
                        </div>

                        <div className="flex justify-center -my-1">
                          <div className="w-0.5 h-3 bg-gradient-to-b from-amber-400 to-cyan-400" />
                        </div>

                        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                              <ArrowRight className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="h-2.5 w-20 bg-white/25 rounded-full mb-1.5" />
                              <div className="h-2 w-24 bg-white/10 rounded-full" />
                            </div>
                          </div>
                          <div className="h-3 w-10 bg-emerald-400/20 border border-emerald-400/30 rounded-full" />
                        </div>
                      </div>

                      <div className="mt-auto p-2.5 rounded-xl bg-black/60 border border-white/5 space-y-1.5">
                        <div className="h-2 w-24 bg-white/15 rounded-full" />
                        <div className="h-2 w-36 bg-primary/30 rounded-full" />
                      </div>
                    </div>

                    {/* SCREEN 4: Partner */}
                    <div
                      className={`absolute inset-4 top-10 bottom-4 flex flex-col transition-all duration-500 ${
                        activeStep === 3
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 translate-y-4 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div>
                          <div className="h-2 w-16 bg-emerald-400/40 rounded-full mb-1.5 animate-pulse" />
                          <div className="h-3 w-28 bg-white/20 rounded-full" />
                        </div>
                        <div className="h-4 w-12 rounded-full bg-emerald-500/20 border border-emerald-500/30" />
                      </div>

                      <div className="mt-3 p-3 rounded-2xl bg-[#161f26] border border-cyan-500/30">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2 h-2 rounded-full bg-primary" />
                          <div className="h-2.5 w-28 bg-white/25 rounded-full" />
                          <div className="h-2 w-6 bg-white/15 rounded-full ml-auto" />
                        </div>
                        <div className="space-y-1.5">
                          <div className="h-2 w-full bg-white/20 rounded-full" />
                          <div className="h-2 w-4/5 bg-white/15 rounded-full" />
                          <div className="h-2 w-3/5 bg-white/10 rounded-full" />
                        </div>
                      </div>

                      <div className="mt-auto pt-2 flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          <div className="h-2 w-20 bg-white/20 rounded-full" />
                        </span>
                        <div className="h-2.5 w-14 bg-primary/30 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column B: Interactive Story Content Swapping */}
              <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
                {/* Section Title */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
                  Our Uniqueness
                </h2>

                {/* Clickable Stage Selector Tabs for Quick Interactivity */}
                <div className="flex items-center gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2">
                  {steps.map((step, idx) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                        activeStep === idx
                          ? "bg-primary/20 text-primary border border-primary/40 shadow-[0_0_12px_rgba(25,167,206,0.3)]"
                          : "bg-white/5 text-white/60 hover:text-white border border-white/10 hover:border-white/20"
                      }`}
                    >
                      {idx + 1}. {step.badge}
                    </button>
                  ))}
                </div>

                {/* Swapping Story Cards */}
                <div className="relative min-h-[220px] sm:min-h-[200px] flex items-center">
                  {steps.map((step, idx) => (
                    <div
                      key={step.id}
                      className={`transition-all duration-500 ${
                        activeStep === idx
                          ? "opacity-100 translate-y-0 relative z-10"
                          : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
                      } flex flex-col justify-center`}
                    >
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-4">
                        {step.headlineLead}
                        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${step.gradient}`}>
                          {step.headlineHighlight}
                        </span>
                      </h3>

                      <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed max-w-xl">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, Verified, Palette, Bot, Activity, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";

export function OurUniqueness() {
  const [activeStep, setActiveStep] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      id: "assessment",
      badge: "Assessment",
      headlineLead: "Analyzes your ecosystem, ",
      headlineHighlight: "finds the upgrade path",
      gradient: "from-primary to-[#5ed4fd]",
      description:
        "We deep-dive into your existing architecture, codebases, and infrastructure to identify bottlenecks and blueprint a clear modernization roadmap.",
    },
    {
      id: "plan",
      badge: "Plan",
      headlineLead: "Maps your roadmap, ",
      headlineHighlight: "aligned with your goals",
      gradient: "from-secondary to-[#5ed4fd]",
      description:
        "We translate assessment findings into a concrete technical plan — prioritized, scoped, and built around your timeline and budget.",
    },
    {
      id: "develop",
      badge: "Develop",
      headlineLead: "Builds your product, ",
      headlineHighlight: "powered by modern engineering",
      gradient: "from-[#5ed4fd] via-primary to-secondary",
      description:
        "We design and build on your existing brand, using AI-accelerated development to move fast without cutting corners.",
    },
    {
      id: "support",
      badge: "Support",
      headlineLead: "Stays with you, ",
      headlineHighlight: "long after launch",
      gradient: "from-primary via-[#5ed4fd] to-secondary",
      description:
        "We keep iterating, maintaining, and scaling your product as your business grows — we don't disappear after handoff.",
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
        Desktop & Mobile: min-h provides comfortable sticky dwell time as user scrolls through stages
      */}
      <div ref={trackRef} className="relative w-full min-h-[280vh] sm:min-h-[300vh] lg:min-h-[340vh]" id="uniqueness-track">
        {/* Sticky Full-Screen Viewport with comfortable top spacing on mobile */}
        <div className="sticky top-0 h-screen h-[100dvh] w-full flex items-start lg:items-center justify-center pt-20 sm:pt-24 lg:pt-0">
          {/* 
            Fixed Background Atmospheric Radial Glows (Static)
            (Seamlessly connects and continues down into the Projects section)
          */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[radial-gradient(circle,_rgba(25,167,206,0.26)_0%,_transparent_70%)] blur-[110px] pointer-events-none z-0" />
          <div className="absolute -left-10 bottom-6 w-[450px] h-[450px] bg-[radial-gradient(circle,_rgba(20,108,148,0.18)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
          <div className="absolute right-10 bottom-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(20,108,148,0.22)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
          <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[radial-gradient(circle,_rgba(94,212,253,0.12)_0%,_transparent_70%)] blur-[90px] pointer-events-none z-0" />


          {/* Main Stage Content */}
          <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10 py-4 sm:py-6 lg:py-0 h-full flex flex-col justify-start lg:justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-14 items-center">
              {/* Column A: Pinned Angled Sticky Phone Mockup */}
              <div className="lg:col-span-6 flex justify-center items-start lg:items-center order-2 lg:order-1 glowbit-phone-wrap select-none pt-1 lg:pt-0 h-[235px] sm:h-[280px] lg:h-auto overflow-hidden lg:overflow-visible phone-mockup-fade">
                <div className="glowbit-phone relative w-[250px] sm:w-[270px] lg:w-[min(290px,38vh)] xl:w-[315px] h-[390px] sm:h-[430px] lg:h-[min(475px,68vh)] xl:h-[min(515px,72vh)] bg-[#14181d] rounded-[2.5rem] xl:rounded-[2.8rem] p-3 xl:p-3.5 border border-white/15">
                  {/* Glossy reflection */}
                  <div className="absolute inset-0 rounded-[2.5rem] xl:rounded-[2.8rem] bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none z-30" />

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
                          <div className="h-2 w-14 bg-primary/30 rounded-full mt-1.5" />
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

                    {/* SCREEN 3: Develop */}
                    <div
                      className={`absolute inset-4 top-10 bottom-4 flex flex-col transition-all duration-500 ${
                        activeStep === 2
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 translate-y-4 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div>
                          <div className="h-2 w-16 bg-primary/40 rounded-full mb-1.5 animate-pulse" />
                          <div className="h-3 w-28 bg-white/20 rounded-full" />
                        </div>
                        <div className="h-4 w-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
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
                          <div className="h-3 w-10 bg-primary/20 border border-primary/30 rounded-full" />
                        </div>

                        <div className="flex justify-center -my-1">
                          <div className="w-0.5 h-3 bg-gradient-to-b from-blue-400 to-cyan-400" />
                        </div>

                        <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                              <Bot className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="h-2.5 w-22 bg-white/25 rounded-full mb-1.5" />
                              <div className="h-2 w-28 bg-primary/20 rounded-full" />
                            </div>
                          </div>
                          <div className="h-3 w-8 bg-primary/20 border border-primary/30 rounded-full animate-pulse" />
                        </div>

                        <div className="flex justify-center -my-1">
                          <div className="w-0.5 h-3 bg-gradient-to-b from-cyan-400 to-[#146C94]" />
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
                          <div className="h-3 w-10 bg-primary/20 border border-primary/30 rounded-full" />
                        </div>
                      </div>

                      <div className="mt-auto p-2.5 rounded-xl bg-black/60 border border-white/5 space-y-1.5">
                        <div className="h-2 w-24 bg-white/15 rounded-full" />
                        <div className="h-2 w-36 bg-primary/30 rounded-full" />
                      </div>
                    </div>

                    {/* SCREEN 4: Support */}
                    <div
                      className={`absolute inset-4 top-10 bottom-4 flex flex-col transition-all duration-500 ${
                        activeStep === 3
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 translate-y-4 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between pb-3 border-b border-white/10">
                        <div>
                          <div className="h-2 w-16 bg-primary/40 rounded-full mb-1.5 animate-pulse" />
                          <div className="h-3 w-28 bg-white/20 rounded-full" />
                        </div>
                        <div className="h-4 w-12 rounded-full bg-primary/20 border border-primary/30" />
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
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                          <div className="h-2 w-20 bg-white/20 rounded-full" />
                        </span>
                        <div className="h-2.5 w-14 bg-primary/30 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column B: Interactive Story Content Swapping */}
              <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2 shrink-0 pt-2 sm:pt-4 lg:pt-0">
                {/* Section Title with comfortable top margin on mobile */}
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 sm:mb-6">
                  How We Work
                </h2>

                {/* Compact Segmented Stage Stepper */}
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <div className="inline-flex items-center p-1.5 rounded-full bg-gradient-to-b from-white/[0.09] to-white/[0.03] border border-white/15 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.18)]">
                    {steps.map((step, idx) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        aria-label={`Go to stage ${idx + 1}: ${step.badge}`}
                        className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                          activeStep === idx
                            ? "bg-gradient-to-r from-primary to-[#5ed4fd] text-[#071318] font-bold shadow-[0_0_18px_rgba(25,167,206,0.45),inset_0_1px_0_rgba(255,255,255,0.4)]"
                            : "text-white/60 hover:text-white hover:bg-white/[0.06]"
                        }`}
                      >
                        <span className={`font-mono text-xs sm:text-sm tracking-tight ${activeStep === idx ? "font-bold text-[#071318]" : "text-white/70"}`}>
                          0{idx + 1}
                        </span>
                        {activeStep === idx && (
                          <span className="text-xs sm:text-sm uppercase tracking-wider font-extrabold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#071318]/70 inline-block" />
                            {step.badge}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="hidden xs:flex items-center gap-1.5 text-xs font-mono text-white/50 pl-1">
                    <span>Stage</span>
                    <span className="text-primary font-bold">0{activeStep + 1}</span>
                    <span className="text-white/30">/</span>
                    <span>04</span>
                  </div>
                </div>

                {/* Swapping Story Cards with Fixed Min-Height for Zero Layout Shift */}
                <div className="relative mt-0 min-h-[175px] sm:min-h-[200px] flex items-start sm:items-center">
                  {steps.map((step, idx) => (
                    <div
                      key={step.id}
                      className={`transition-all duration-500 ${
                        activeStep === idx
                          ? "opacity-100 translate-y-0 relative z-10"
                          : "opacity-0 translate-y-3 absolute inset-0 pointer-events-none"
                      } flex flex-col justify-start sm:justify-center`}
                    >
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-3 sm:mb-4">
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

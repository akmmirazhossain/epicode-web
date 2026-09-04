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

          {/* Section Header Bar */}
          <div className="absolute top-6 md:top-8 left-0 right-0 max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between z-20 pointer-events-none">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono text-[11px] font-semibold tracking-widest uppercase text-white/80">
                Our Uniqueness
              </span>
            </div>

            {/* Step Progress Indicator Dots */}
            <div className="hidden sm:flex items-center gap-2 pointer-events-auto">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Step ${idx + 1}`}
                  onClick={() => setActiveStep(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeStep === idx
                      ? "w-8 bg-primary shadow-[0_0_8px_#19A7CE]"
                      : "w-3 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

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
                          <div className="text-[10px] font-mono uppercase text-primary tracking-wider">
                            Audit Engine
                          </div>
                          <div className="text-sm font-bold text-white">System Diagnostics</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-mono font-semibold border border-primary/30">
                          LIVE
                        </span>
                      </div>

                      <div className="mt-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                        <div>
                          <div className="text-[11px] text-white/50">Overall Health Score</div>
                          <div className="text-2xl font-extrabold text-white flex items-baseline gap-1">
                            98<span className="text-xs text-primary font-normal">%</span>
                          </div>
                          <div className="text-[10px] text-emerald-400 font-mono mt-0.5">+14% vs. legacy</div>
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

                      <div className="mt-3 space-y-2">
                        <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                          Active Services (14/14)
                        </div>
                        <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="text-xs font-mono text-white/90">Next.js Edge</span>
                          </div>
                          <span className="text-[10px] font-mono text-white/40">18ms p99</span>
                        </div>
                        <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="text-xs font-mono text-white/90">NestJS Core API</span>
                          </div>
                          <span className="text-[10px] font-mono text-white/40">24ms p99</span>
                        </div>
                        <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span className="text-xs font-mono text-white/90">PostgreSQL Pool</span>
                          </div>
                          <span className="text-[10px] font-mono text-white/40">Zero locks</span>
                        </div>
                      </div>

                      <div className="mt-auto pt-2 flex flex-wrap gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[10px] text-primary font-mono">
                          Next.js 14
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-white/70 font-mono">
                          NestJS
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-white/70 font-mono">
                          Postgres
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-white/70 font-mono">
                          Redis
                        </span>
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
                          <div className="text-[10px] font-mono uppercase text-secondary tracking-wider">
                            Design System
                          </div>
                          <div className="text-sm font-bold text-white">Brand DNA Tokens</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/80 text-[10px] font-mono">
                          v3.2
                        </span>
                      </div>

                      <div className="mt-3 p-3 rounded-2xl bg-white/[0.04] border border-white/10">
                        <div className="text-[10px] font-mono text-white/40 uppercase mb-2">
                          Color Swatches
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-full h-8 rounded-lg bg-[#19A7CE] border border-white/20" />
                            <span className="text-[9px] font-mono text-white/60">Primary</span>
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-full h-8 rounded-lg bg-[#146C94] border border-white/20" />
                            <span className="text-[9px] font-mono text-white/60">Deep</span>
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-full h-8 rounded-lg bg-[#ffb871] border border-white/20" />
                            <span className="text-[9px] font-mono text-white/60">Accent</span>
                          </div>
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-full h-8 rounded-lg bg-[#0F1416] border border-white/20" />
                            <span className="text-[9px] font-mono text-white/60">Canvas</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                        <div className="text-[10px] font-mono text-white/40 uppercase">
                          Typography Specimen
                        </div>
                        <div className="text-sm font-bold text-white tracking-tight">
                          Geist Sans · Display 700
                        </div>
                        <div className="text-[11px] font-mono text-primary">
                          JetBrains Mono · Code 500
                        </div>
                      </div>

                      <div className="mt-auto p-3.5 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/20 backdrop-blur-md shadow-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[11px] font-semibold text-white">
                            Custom Component
                          </span>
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
                          <div className="text-[10px] font-mono uppercase text-tertiary tracking-wider">
                            Workflow AI
                          </div>
                          <div className="text-sm font-bold text-white">Autonomous Pipeline</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-semibold border border-emerald-500/30">
                          RUNNING
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                              <Sparkles className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-white">Webhook Ingest</div>
                              <div className="text-[10px] font-mono text-white/40">
                                Event: order.created
                              </div>
                            </div>
                          </div>
                          <span className="text-[9px] font-mono text-emerald-400">Triggered</span>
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
                              <div className="text-xs font-semibold text-amber-200">
                                Epicode AI Agent
                              </div>
                              <div className="text-[10px] font-mono text-amber-300/70">
                                Structured JSON Extract
                              </div>
                            </div>
                          </div>
                          <span className="text-[9px] font-mono text-amber-300 animate-pulse">
                            0.42s
                          </span>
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
                              <div className="text-xs font-semibold text-white">
                                Sync DB & Slack
                              </div>
                              <div className="text-[10px] font-mono text-white/40">
                                PostgreSQL committed
                              </div>
                            </div>
                          </div>
                          <span className="text-[9px] font-mono text-emerald-400">Synced</span>
                        </div>
                      </div>

                      <div className="mt-auto p-2.5 rounded-xl bg-black/60 border border-white/5 font-mono text-[10px] space-y-1">
                        <div className="text-white/40">$ pipeline.exec() OK</div>
                        <div className="text-primary">&gt; 12,480 cycles automated today</div>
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
                          <div className="text-[10px] font-mono uppercase text-emerald-400 tracking-wider">
                            Engineering SLA
                          </div>
                          <div className="text-sm font-bold text-white">Continuous Partner</div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">
                          24/7 Sentry
                        </span>
                      </div>

                      <div className="mt-3 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="text-[10px] font-mono text-white/40 uppercase">
                              30-Day Availability
                            </div>
                            <div className="text-2xl font-black text-white mt-0.5">
                              99.99<span className="text-xs text-emerald-400 font-normal">%</span>
                            </div>
                          </div>
                          <div className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono">
                            Zero Incidents
                          </div>
                        </div>

                        <div className="flex items-end gap-1 h-8 mt-3 pt-1">
                          <div className="flex-1 bg-emerald-400/80 h-full rounded-sm" />
                          <div className="flex-1 bg-emerald-400/80 h-full rounded-sm" />
                          <div className="flex-1 bg-emerald-400/80 h-full rounded-sm" />
                          <div className="flex-1 bg-emerald-400/80 h-full rounded-sm" />
                          <div className="flex-1 bg-emerald-400/80 h-full rounded-sm" />
                          <div className="flex-1 bg-emerald-400/80 h-[92%] rounded-sm" />
                          <div className="flex-1 bg-emerald-400/80 h-full rounded-sm" />
                          <div className="flex-1 bg-emerald-400/80 h-full rounded-sm" />
                        </div>
                      </div>

                      <div className="mt-3 p-3 rounded-2xl bg-[#161f26] border border-cyan-500/30">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-[11px] font-bold text-white">
                            #epicode-dedicated-eng
                          </span>
                          <span className="text-[9px] font-mono text-white/40 ml-auto">Now</span>
                        </div>
                        <div className="text-[11px] text-white/80 leading-relaxed">
                          "Deployed v2.8.4 latency patch to us-east cluster. Latency dropped to 14ms. All green."
                        </div>
                      </div>

                      <div className="mt-auto pt-2 flex items-center justify-between text-[11px] font-mono text-white/60">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          Standby: 3 Active
                        </span>
                        <span className="text-primary font-semibold">Tier-1 SLA</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column B: Interactive Story Content Swapping */}
              <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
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

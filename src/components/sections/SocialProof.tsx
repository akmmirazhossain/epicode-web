import React from "react";
import { Star, ShieldCheck, CheckCircle, Flame } from "lucide-react";

export function SocialProof() {
  const clients = [
    {
      name: "SYNAPSE AI",
      tagline: "Neural Ops",
      icon: (
        <svg className="w-8 h-8 text-white/70 transition-colors duration-300 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="5" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="19" cy="19" r="2" />
          <path d="M10 10l-3.5-3.5M14 10l3.5-3.5M10 14l-3.5 3.5M14 14l3.5 3.5" />
        </svg>
      ),
    },
    {
      name: "NEXUS PAY",
      tagline: "Global Rails",
      icon: (
        <svg className="w-8 h-8 text-white/70 transition-colors duration-300 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24">
          <rect height="16" rx="2" width="20" x="2" y="4" />
          <line x1="2" x2="22" y1="10" y2="10" />
          <line x1="6" x2="10" y1="15" y2="15" />
          <circle cx="17" cy="15" r="1.5" />
        </svg>
      ),
    },
    {
      name: "KINETIC LABS",
      tagline: "Robotics & Edge",
      icon: (
        <svg className="w-8 h-8 text-white/70 transition-colors duration-300 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      name: "AURA HEALTH",
      tagline: "Biotech Telemetry",
      icon: (
        <svg className="w-8 h-8 text-white/70 transition-colors duration-300 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      ),
    },
    {
      name: "VORTEX CLOUD",
      tagline: "Multi-region Infra",
      icon: (
        <svg className="w-8 h-8 text-white/70 transition-colors duration-300 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24">
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
          <circle cx="12" cy="13" r="1.5" />
        </svg>
      ),
    },
    {
      name: "QUANTUM FLOW",
      tagline: "Streaming Core",
      icon: (
        <svg className="w-8 h-8 text-white/70 transition-colors duration-300 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" viewBox="0 0 24 24">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          <circle cx="12" cy="12" r="8" strokeDasharray="2 4" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-28 md:py-36 relative overflow-hidden bg-black border-t border-white/5" id="clients">
      {/* Atmospheric Glows */}
      <div className="absolute left-1/2 -top-24 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(circle,_rgba(25,167,206,0.18)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
      <div className="absolute right-[-100px] bottom-0 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(20,108,148,0.2)_0%,_transparent_70%)] blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary mb-5 shadow-[0_0_15px_rgba(25,167,206,0.2)]">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_6px_#19A7CE]" />
            <span className="font-mono text-xs font-semibold tracking-widest uppercase">
              GLOBAL PARTNERSHIPS
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-5 leading-tight">
            Our Happy Clients
          </h2>

          <p className="text-on-surface-variant text-base sm:text-lg lg:text-xl font-normal leading-relaxed">
            Trusted by visionary founders and technology leaders building mission-critical software.
          </p>
        </div>
      </div>

      {/* Infinite Glow Marquee Strip */}
      <div className="relative w-full overflow-hidden marquee-container py-4 select-none">
        {/* Left and Right Gradient Masking */}
        <div className="absolute top-0 left-0 bottom-0 w-24 sm:w-48 bg-gradient-to-r from-black via-black/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-24 sm:w-48 bg-gradient-to-l from-black via-black/80 to-transparent z-20 pointer-events-none" />

        <div className="flex w-max animate-marquee marquee-track items-center gap-6 sm:gap-8">
          {/* Loop Set 1 */}
          {clients.map((client, idx) => (
            <div
              key={`c1-${idx}`}
              className="client-logo-card flex items-center gap-3.5 px-6 sm:px-8 py-4 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl group cursor-pointer shrink-0 min-w-[210px] sm:min-w-[240px]"
            >
              {client.icon}
              <div className="flex flex-col">
                <span className="client-text font-sans text-base sm:text-lg font-bold text-white/80 tracking-wider transition-colors duration-300">
                  {client.name}
                </span>
                <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase">
                  {client.tagline}
                </span>
              </div>
            </div>
          ))}

          {/* Loop Set 2 (Duplicate for Seamless Scroll) */}
          {clients.map((client, idx) => (
            <div
              key={`c2-${idx}`}
              aria-hidden="true"
              className="client-logo-card flex items-center gap-3.5 px-6 sm:px-8 py-4 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl group cursor-pointer shrink-0 min-w-[210px] sm:min-w-[240px]"
            >
              {client.icon}
              <div className="flex flex-col">
                <span className="client-text font-sans text-base sm:text-lg font-bold text-white/80 tracking-wider transition-colors duration-300">
                  {client.name}
                </span>
                <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase">
                  {client.tagline}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Proof Metric & Spotlight Testimonial Strip */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 mt-14 sm:mt-16">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 relative overflow-hidden bg-gradient-to-br from-[#12161b]/90 via-[#0e1216]/80 to-[#0a0d10]/95 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Key Metric Badge */}
            <div className="lg:col-span-5 flex flex-col items-start gap-4 border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                VERIFIED OUTCOME
              </div>

              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-none">
                100%{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#5ed4fd]">
                  On-Time
                </span>
              </div>

              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
                Flawless execution across{" "}
                <span className="text-white font-semibold">40+ production deployments</span> for high-growth tech ventures.
              </p>

              <div className="flex items-center gap-6 pt-2">
                <div className="flex -space-x-2.5 overflow-hidden">
                  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-black bg-gradient-to-tr from-cyan-600 to-blue-500 flex items-center justify-center text-[11px] font-bold text-white">
                    NP
                  </div>
                  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-black bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-[11px] font-bold text-white">
                    SA
                  </div>
                  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-black bg-gradient-to-tr from-emerald-500 to-teal-700 flex items-center justify-center text-[11px] font-bold text-white">
                    KL
                  </div>
                  <div className="inline-block h-8 w-8 rounded-full ring-2 ring-black bg-white/10 flex items-center justify-center text-[10px] font-mono font-bold text-primary border border-primary/40">
                    +37
                  </div>
                </div>
                <span className="text-xs font-mono text-white/50">Zero rollback record</span>
              </div>
            </div>

            {/* Testimonial Quote */}
            <div className="lg:col-span-7 flex flex-col gap-4 lg:pl-4">
              <div className="flex items-center gap-1 text-primary">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
                <span className="text-xs font-mono text-white/50 ml-2">5.0 Star Rating</span>
              </div>

              <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium text-white/95 leading-snug">
                “
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/80">
                  Epicode transformed our product architecture into an enterprise powerhouse.
                </span>{" "}
                Their speed, precision, and proactive engineering are unlike any agency we’ve ever partnered with.”
              </blockquote>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-[#146C94]/40 border border-primary/40 flex items-center justify-center text-primary font-bold text-sm">
                    NP
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Marcus Vance</div>
                    <div className="text-xs font-mono text-primary/80">CTO, Nexus Pay</div>
                  </div>
                </div>

                <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-white/60">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" /> Enterprise SLA
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

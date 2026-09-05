import React from "react";
import { Rocket, Building2, Landmark, Users2 } from "lucide-react";

export function WhoWeBuildFor() {
  const categories = [
    {
      title: "Startups",
      sub: "MVP to scale",
      icon: Rocket,
    },
    {
      title: "Agencies",
      sub: "White-label development",
      icon: Building2,
    },
    {
      title: "Enterprises",
      sub: "Built for scale",
      icon: Landmark,
    },
    {
      title: "In-House Teams",
      sub: "Extends your team",
      icon: Users2,
    },
  ];

  return (
    <section className="w-full border-y border-white/10 bg-[#0a0f11]/80 backdrop-blur-md py-5 sm:py-6 md:py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-0 lg:divide-x divide-white/10">
          {categories.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2.5 sm:gap-3.5 lg:gap-4 p-2.5 sm:p-3 lg:px-5 xl:px-6 lg:py-2 rounded-xl bg-white/[0.02] sm:bg-transparent border border-white/5 sm:border-none group cursor-pointer transition-all"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/10 group-hover:border-primary/30 group-hover:scale-105 transition-all shadow-[0_0_15px_rgba(25,167,206,0.15)] shrink-0">
                  <Icon className="w-4 h-4 sm:w-6 sm:h-6 drop-shadow-[0_0_8px_rgba(25,167,206,0.5)]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="text-sm sm:text-base lg:text-lg font-bold text-white group-hover:text-primary-glow transition-colors tracking-tight">
                    {item.title}
                  </div>
                  <div className="text-[11px] sm:text-xs lg:text-sm font-mono text-white/50 group-hover:text-white/70 transition-colors leading-snug">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

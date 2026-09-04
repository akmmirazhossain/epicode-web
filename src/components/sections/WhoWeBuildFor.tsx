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
    <section className="w-full border-y border-white/10 bg-[#0a0f11]/80 backdrop-blur-md py-6 md:py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 gap-6 sm:gap-0">
          {categories.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 sm:gap-3.5 lg:gap-4 sm:px-4 lg:px-5 xl:px-6 py-2 group cursor-pointer transition-all"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary/10 group-hover:border-primary/30 group-hover:scale-105 transition-all shadow-[0_0_15px_rgba(25,167,206,0.15)] shrink-0">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow-[0_0_8px_rgba(25,167,206,0.5)]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="text-base sm:text-lg font-bold text-white group-hover:text-primary-glow transition-colors tracking-tight">
                    {item.title}
                  </div>
                  <div className="text-xs sm:text-sm font-mono text-white/50 group-hover:text-white/70 transition-colors leading-snug">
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

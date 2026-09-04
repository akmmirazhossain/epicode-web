import React from "react";
import { ExternalLink, Shield, Server, Box, Terminal, Activity, Database, Blocks, Network, MapPin, PackageCheck, Repeat, Timer } from "lucide-react";

export function FeaturedProduct() {
  const architectureTags = [
    { text: "Service-oriented Laravel 12 architecture", icon: <Blocks className="w-4 h-4 text-rose-400" /> },
    { text: "4 isolated API surfaces (Customer / Kitchen / Rider / Admin)", icon: <Network className="w-4 h-4 text-purple-400" /> },
    { text: "Haversine geo-distance pricing engine", icon: <MapPin className="w-4 h-4 text-emerald-400" /> },
    { text: "Mealbox reconciliation system", icon: <PackageCheck className="w-4 h-4 text-amber-400" /> },
    { text: "Auto-recurring subscription orders", icon: <Repeat className="w-4 h-4 text-blue-400" /> },
    { text: "Per-minute cron scheduler", icon: <Timer className="w-4 h-4 text-cyan-400" /> },
  ];

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-black border-t border-white/5" id="featured-product">
      {/* Background glow */}
      <div className="absolute left-1/4 top-1/3 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(25,167,206,0.15)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
      <div className="absolute right-10 bottom-10 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(20,108,148,0.15)_0%,_transparent_70%)] blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="rounded-[2.5rem] p-8 sm:p-12 lg:p-14 bg-[#0e1217]/90 border border-primary/20 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(25,167,206,0.1)] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Architecture Details */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary shadow-[0_0_15px_rgba(25,167,206,0.15)]">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_6px_#19A7CE]" />
                <span className="font-mono text-xs font-semibold tracking-widest uppercase text-white/90">
                  Dalbhath.com Case Study
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Built by EpicodeIT —{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#88cffb]">
                  Engineered, Not Templated
                </span>
              </h2>

              <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed mb-8">
                A service-oriented Laravel 12 API powering real-time mealbox tracking, wallet payment splitting, and geo-distance delivery pricing across Dhaka — architected end-to-end by EpicodeIT.
              </p>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-3 mb-8 w-full">
                {architectureTags.map((tag, i) => (
                  <span key={i} className="flex items-start sm:items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#090b0f] border border-white/5 font-mono text-sm text-gray-300/90 tracking-wide max-w-full">
                    <span className="shrink-0 mt-0.5 sm:mt-0">{tag.icon}</span>
                    <span className="text-left leading-snug break-words">{tag.text}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Dual Phone HUD Mockups */}
            <div className="lg:col-span-6 w-full relative flex items-center justify-center min-h-[480px] sm:min-h-[560px] select-none mt-10 lg:mt-0">
              <div className="absolute w-80 h-80 rounded-full bg-primary/10 blur-[80px] pointer-events-none -translate-x-6" />

              {/* Phone 1: Customer App */}
              <div className="absolute left-0 sm:left-4 top-0 w-[240px] sm:w-[260px] h-[480px] bg-[#14181d] rounded-[2.2rem] p-3 border border-white/10 shadow-2xl z-20 transition-transform duration-500 hover:-translate-y-2">
                <div className="w-full h-full rounded-[1.8rem] bg-[#0c1014] p-3.5 flex flex-col border border-white/5">
                  <div className="w-16 h-3 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1e252d]" />
                  </div>

                  <div className="space-y-4 flex-1">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-[10px] font-mono text-white/80 uppercase font-bold">
                        Customer App
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className="text-[10px] text-white/50 mb-1">Wallet Balance</div>
                      <div className="text-xl font-black text-white font-mono">৳850.00</div>
                    </div>

                    <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                      <div className="text-[10px] font-mono text-primary font-bold uppercase mb-1">
                        Today&apos;s Lunch
                      </div>
                      <div className="text-xs font-bold text-white mb-1">Premium Beef Tehari</div>
                      <div className="text-[10px] text-white/60">Dispatched · ETA 1:15 PM</div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[9px] font-mono text-white/40 uppercase tracking-wider">
                        Weekly Pre-Order Calendar
                      </div>
                      <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-[9px]">
                        {["M","T","W","T","F"].map((day, i) => (
                          <div key={i} className={`p-1.5 rounded border ${
                            i < 3 ? "bg-white/10 text-white/50 border-white/5" : 
                            i === 3 ? "bg-primary/20 text-primary font-bold border-primary/40" : 
                            "bg-white/[0.02] text-white/30 border-white/5"
                          }`}>
                            {day}<br/>{i < 3 ? "✓" : i === 3 ? "TODAY" : "-"}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone 2: Rider App */}
              <div className="absolute right-0 sm:right-0 bottom-0 w-[240px] sm:w-[260px] h-[480px] bg-[#161f26] rounded-[2.2rem] p-3 border border-primary/30 shadow-[0_30px_60px_rgba(0,0,0,0.8)] z-30 transition-transform duration-500 hover:-translate-y-2">
                <div className="w-full h-full rounded-[1.8rem] bg-[#0c1014] p-3.5 flex flex-col border border-white/5">
                  <div className="w-16 h-3 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
                  </div>

                  <div className="space-y-4 flex-1">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">
                        Rider App
                      </span>
                      <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className="text-[10px] text-white/50 mb-1">Active Delivery Batch</div>
                      <div className="text-sm font-bold text-white font-mono">
                        #BATCH-A (Gulshan-1)
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="text-[10px] font-mono text-cyan-400 uppercase font-bold mb-0.5">Live Drop Progress</div>
                          <div className="text-xs font-bold text-white">Drop 8 of 15</div>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold">53%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-black overflow-hidden border border-white/10">
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full" style={{ width: "53%" }} />
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#1a1414] border border-rose-500/20">
                      <div className="text-[10px] font-mono text-rose-400 uppercase font-bold mb-1">
                        Mealbox Return Count
                      </div>
                      <div className="flex items-end gap-2">
                        <span className="text-xl font-black text-white font-mono">12</span>
                        <span className="text-[10px] text-white/50 mb-1">boxes collected</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

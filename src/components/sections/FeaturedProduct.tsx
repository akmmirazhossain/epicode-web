import React from "react";
import { ExternalLink, FileText, Wallet, QrCode, Route, Gauge, Navigation } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export function FeaturedProduct() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-black border-t border-white/5" id="featured-product">
      {/* Background glow */}
      <div className="absolute left-1/4 top-1/3 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(25,167,206,0.2)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
      <div className="absolute right-10 bottom-10 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(20,108,148,0.2)_0%,_transparent_70%)] blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="rounded-[2.5rem] p-8 sm:p-12 lg:p-14 bg-[#0e1217]/90 border border-cyan-500/25 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(25,167,206,0.15)] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary shadow-[0_0_15px_rgba(25,167,206,0.2)]">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_6px_#19A7CE]" />
                <span className="font-mono text-xs font-semibold tracking-widest uppercase text-white/90">
                  BUILT BY EPICODE IT · PROPRIETARY PLATFORM
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                  Dalbhath
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#5ed4fd] to-[#88cffb]">
                    .com
                  </span>
                </h2>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  LIVE IN PRODUCTION
                </span>
              </div>

              <p className="text-white/90 text-lg sm:text-xl font-medium mb-3 leading-snug">
                Urban food subscription & multi-point dispatch architecture running daily in Dhaka.
              </p>

              <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed mb-6">
                Engineered end-to-end by Epicode IT. We architected the real-time kitchen routing heuristics, micro-deposit mealbox QR tracking, and sub-second bKash wallet transactions to power seamless, zero-waste lunch delivery across high-density commercial hubs.
              </p>

              {/* Feature Chips */}
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/80 flex items-center gap-1.5">
                  <Route className="w-3.5 h-3.5 text-primary" /> Multi-Drop Heuristic Routing
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/80 flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 text-primary" /> Automated bKash Ledger
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/80 flex items-center gap-1.5">
                  <QrCode className="w-3.5 h-3.5 text-primary" /> Zero-Waste Mealbox QR Deposit
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/80 flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-primary" /> Sub-15ms Latency Queue
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="https://dalbhath.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-primary-dark hover:brightness-110 text-white font-bold text-sm tracking-wide shadow-[0_8px_25px_rgba(25,167,206,0.35)] hover:shadow-[0_12px_32px_rgba(25,167,206,0.55)] transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <span>Launch Dalbhath ↗</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 text-white font-semibold text-sm transition-all duration-300"
                >
                  <span>Read Architecture Whitepaper</span>
                  <FileText className="w-4 h-4 text-white/70" />
                </a>
              </div>
            </div>

            {/* Right Column: Dual Phone HUD Mockups */}
            <div className="lg:col-span-6 w-full relative flex items-center justify-center min-h-[480px] sm:min-h-[520px] select-none">
              <div className="absolute w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none -translate-x-6" />

              {/* Phone 1: Customer App */}
              <div className="absolute left-2 sm:left-4 top-2 w-[240px] sm:w-[270px] h-[450px] bg-[#14181d] rounded-[2.2rem] p-3 border border-white/15 shadow-2xl z-20 transition-transform duration-500 hover:-translate-y-2">
                <div className="w-full h-full rounded-[1.8rem] bg-[#0c1014] p-3.5 flex flex-col justify-between border border-white/5">
                  <div className="w-16 h-3 bg-black rounded-full mx-auto mb-2 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1e252d]" />
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-[10px] font-mono text-primary uppercase font-semibold">
                        Customer App
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400">bKash Active</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-white/50">Wallet Balance</div>
                        <div className="text-lg font-black text-white">৳350.00</div>
                      </div>
                      <Wallet className="w-5 h-5 text-primary" />
                    </div>

                    <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/30">
                      <div className="text-[10px] font-mono text-primary font-semibold uppercase">
                        Today's Lunch
                      </div>
                      <div className="text-xs font-bold text-white mt-0.5">Shorshe Ilish + Rice</div>
                      <div className="text-[10px] text-white/60">Eta: 1:15 PM · Pod #4</div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[9px] font-mono text-white/40 uppercase tracking-wider">
                        Weekly Dispatch Plan
                      </div>
                      <div className="grid grid-cols-5 gap-1 text-center font-mono text-[9px]">
                        <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          M<br />✓
                        </div>
                        <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          T<br />✓
                        </div>
                        <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          W<br />✓
                        </div>
                        <div className="p-1.5 rounded bg-primary/20 text-primary font-bold border border-primary/40">
                          TH<br />NOW
                        </div>
                        <div className="p-1.5 rounded bg-white/5 text-white/40 border border-white/5">
                          F<br />SET
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-white/50">
                    <span>Cycle: 22/30 Days</span>
                    <span className="text-primary font-semibold">Tier 1 Plan</span>
                  </div>
                </div>
              </div>

              {/* Phone 2: Rider Dispatch HUD */}
              <div className="absolute right-2 sm:right-6 bottom-2 w-[240px] sm:w-[270px] h-[450px] bg-[#161f26] rounded-[2.2rem] p-3 border border-cyan-500/30 shadow-2xl z-30 transition-transform duration-500 hover:-translate-y-2">
                <div className="w-full h-full rounded-[1.8rem] bg-[#0c1014] p-3.5 flex flex-col justify-between border border-white/5">
                  <div className="w-16 h-3 bg-black rounded-full mx-auto mb-2 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between pb-2 border-b border-white/5">
                      <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold">
                        Rider Dispatch HUD
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-mono">
                        GPS LOCK
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-white/50">Active Route</div>
                        <div className="text-sm font-bold text-white font-mono">
                          #DH-12 (Dhanmondi)
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[9px] font-mono text-emerald-400">32 km/h</div>
                        <div className="text-[10px] text-white/40">Speed</div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-start gap-2.5">
                      <Navigation className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-white">Road 27, House 42</div>
                        <div className="text-[10px] text-white/60">Next drop · 300m remaining</div>
                      </div>
                    </div>

                    <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5 font-mono text-[10px] space-y-1">
                      <div className="flex justify-between text-white/60">
                        <span>Drop 4 of 9</span>
                        <span className="text-primary">44% Completed</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: "44%" }} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-white/40">ETA: 8 mins</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      Live Sync
                    </span>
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

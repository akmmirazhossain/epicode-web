"use client";

import React from "react";
import { ArrowRight, ChevronRight, Search, Zap, Compass, Home, LayoutGrid, Bell, User, Lock, ShoppingBag, Heart, SlidersHorizontal, Plus, Sparkles } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { CloudflareImage } from "@/src/components/ui/cloudflare-image";

export function Hero() {
  return (
    <header className="relative min-h-[90vh] flex items-center pt-24 sm:pt-28 pb-20 overflow-hidden bg-black">
      {/* Atmospheric Background Radial Glows (Static) */}
      <div className="absolute top-1/4 right-[25%] w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(25,167,206,0.25)_0%,_transparent_65%)] blur-[90px] pointer-events-none z-0" />
      <div className="absolute -top-12 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(20,108,148,0.32)_0%,_transparent_65%)] blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[radial-gradient(circle,_rgba(94,212,253,0.18)_0%,_transparent_70%)] blur-[90px] pointer-events-none z-0" />
      <div className="absolute top-1/3 left-4 w-[380px] h-[380px] bg-[radial-gradient(circle,_rgba(25,167,206,0.12)_0%,_transparent_65%)] blur-[95px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 w-full mt-12 sm:mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Dual Action Buttons */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left z-20">
            {/* Tag / Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#19A7CE] animate-pulse" />
              <span className="font-mono text-xs font-semibold tracking-wider uppercase text-primary">
                CODE THE UNIMAGINED
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold text-[#f3f6f8] leading-[1.12] tracking-tight mb-6 max-w-2xl">
              We build what you{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#5ed4fd] to-[#88cffb]">
                imagine.
              </span>
            </h1>

            {/* Subtext description */}
            <p className="text-on-surface-variant text-base sm:text-lg mb-8 max-w-lg leading-relaxed">
              What used to be too complex to build is now within reach — we build it for you.
            </p>

            {/* Dual Action Buttons matching reference layout */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Primary Download / Action Button */}
              <Button
                variant="default"
                size="lg"
                className="gap-2.5 rounded-full text-base font-bold cursor-pointer group bg-gradient-to-r from-primary via-[#5ed4fd] to-secondary hover:from-[#5ed4fd] hover:to-primary text-[#020d18] shadow-[0_8px_25px_rgba(25,167,206,0.35)] hover:shadow-[0_12px_32px_rgba(25,167,206,0.55)] border border-cyan-300/40 transition-all duration-300"
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="text-[#020d18] font-bold">Get a Quote</span>
                <ArrowRight className="w-5 h-5 text-[#020d18] group-hover:translate-x-1 transition-transform stroke-[2.5]" />
              </Button>

              {/* Secondary Pill Button with White Circular Icon */}
              <a
                href="#projects"
                className="inline-flex items-center gap-3.5 pl-1.5 pr-6 py-1.5 rounded-full bg-[#161a1e] border border-white/10 hover:border-white/20 hover:bg-[#1e2329] text-white/90 hover:text-white font-medium text-base transition-all duration-300 group"
              >
                <span className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-md group-hover:translate-x-0.5 transition-transform">
                  <ChevronRight className="w-5 h-5 stroke-[2.5]" />
                </span>
                <span>View Our Work</span>
              </a>
            </div>
          </div>

          {/* Right Column: Floating Mockups (E-Commerce Fashion Website + Companion Mobile App) */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex justify-center lg:justify-end items-center mt-6 lg:mt-0">
            <div className="relative w-full max-w-[340px] sm:max-w-[500px] lg:max-w-[620px] h-[390px] sm:h-[480px] lg:h-[560px] flex items-center justify-center phone-perspective select-none">
              {/* E-Commerce Fashion Website UI Mockup Screen (Abstract Skeletons, No domain/logo) */}
              <div className="absolute right-0 sm:right-2 top-1 sm:top-4 w-[280px] sm:w-[420px] md:w-[480px] lg:w-[540px] h-[310px] sm:h-[400px] md:h-[450px] lg:h-[490px] bg-[#12161c] rounded-2xl sm:rounded-3xl p-2.5 sm:p-4 border border-white/10 z-10 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] animate-float-delayed">
                {/* Browser Top Navigation Bar (Domain removed, abstract search pill skeleton) */}
                <div className="h-8 w-full bg-[#0d1014] rounded-xl px-3 flex items-center justify-between border border-white/5 mb-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
                  </div>
                  <div className="h-5 w-36 sm:w-52 px-2.5 rounded-full bg-[#181d24] border border-white/5 flex items-center gap-1.5">
                    <Search className="w-2.5 h-2.5 text-white/30" />
                    <div className="h-1.5 w-16 sm:w-24 bg-white/20 rounded" />
                  </div>
                  <div className="flex items-center gap-2.5 text-white/70">
                    <Heart className="w-3.5 h-3.5 text-white/40" />
                    <div className="relative flex items-center">
                      <ShoppingBag className="w-3.5 h-3.5 text-white" />
                      <span className="absolute -top-1 -right-1.5 w-3 h-3 rounded-full bg-primary text-black font-bold text-[8px] flex items-center justify-center font-mono">
                        2
                      </span>
                    </div>
                  </div>
                </div>

                {/* Website Inner Content Canvas (Phone UI Style: Skeletons & Minimalist Geometry) */}
                <div className="w-full h-[calc(100%-44px)] rounded-xl bg-[#090b0e] border border-white/5 p-3 sm:p-4 flex flex-col justify-between overflow-hidden">
                  {/* Category Navigation Bar Skeleton */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="h-2 w-14 bg-primary/90 rounded-full" />
                      <div className="h-2 w-12 bg-white/25 rounded-full hidden sm:block" />
                      <div className="h-2 w-16 bg-white/25 rounded-full hidden sm:block" />
                      <div className="h-2 w-10 bg-white/25 rounded-full" />
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/5 border border-white/10">
                      <SlidersHorizontal className="w-2.5 h-2.5 text-white/40" />
                      <div className="h-1.5 w-8 bg-white/30 rounded" />
                    </div>
                  </div>

                  {/* Fashion Headline Strip Skeleton */}
                  <div className="flex items-center justify-between my-2">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <div className="h-2 w-20 bg-primary/80 rounded" />
                      </div>
                      <div className="h-3 w-36 sm:w-52 bg-white/90 rounded" />
                    </div>
                    <div className="h-2 w-14 bg-white/20 rounded hidden sm:block" />
                  </div>

                  {/* Fashion Products Grid with Skeletons */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-2.5 my-1 flex-1">
                    {/* Item 1: Coat */}
                    <div className="rounded-xl bg-[#11161d] border border-white/5 p-2 flex flex-col justify-between">
                      <div className="w-full h-20 sm:h-24 rounded-lg bg-gradient-to-b from-[#1c2430] via-[#151b24] to-[#0c1015] relative overflow-hidden flex items-center justify-center p-2">
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md text-[8px] font-mono text-primary border border-primary/20">
                          LIMITED
                        </span>
                        {/* Minimalist fashion silhouette outline */}
                        <div className="w-10 h-16 rounded-t-xl bg-gradient-to-b from-stone-400/25 to-stone-700/10 border-t border-x border-white/20 flex flex-col items-center pt-2">
                          <div className="w-4 h-2 rounded-full border border-white/30" />
                          <div className="w-0.5 h-8 bg-white/20 mt-1" />
                        </div>
                      </div>
                      <div className="mt-2 space-y-1.5">
                        <div className="h-2.5 w-20 sm:w-24 bg-white/85 rounded" />
                        <div className="h-2 w-14 sm:w-16 bg-white/30 rounded" />
                        <div className="flex items-center justify-between pt-1">
                          <div className="h-2.5 w-10 bg-primary/90 rounded" />
                          <span className="w-4 h-4 rounded-full bg-white/10 text-white flex items-center justify-center">
                            <Plus className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Item 2: Boots */}
                    <div className="rounded-xl bg-[#11161d] border border-white/5 p-2 flex flex-col justify-between">
                      <div className="w-full h-20 sm:h-24 rounded-lg bg-gradient-to-b from-[#1e2329] via-[#16191f] to-[#0d0f13] relative overflow-hidden flex items-center justify-center p-2">
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md text-[8px] font-mono text-emerald-400 border border-emerald-400/20">
                          NEW
                        </span>
                        {/* Minimalist boot silhouette */}
                        <div className="w-11 h-14 relative flex items-end justify-center">
                          <div className="w-7 h-10 bg-gradient-to-b from-zinc-500/25 to-zinc-800/20 rounded-t-md border-t border-x border-white/20" />
                          <div className="w-11 h-3 bg-zinc-700/30 rounded-full border border-white/20 absolute bottom-0" />
                        </div>
                      </div>
                      <div className="mt-2 space-y-1.5">
                        <div className="h-2.5 w-20 sm:w-24 bg-white/85 rounded" />
                        <div className="h-2 w-14 sm:w-16 bg-white/30 rounded" />
                        <div className="flex items-center justify-between pt-1">
                          <div className="h-2.5 w-10 bg-primary/90 rounded" />
                          <span className="w-4 h-4 rounded-full bg-white/10 text-white flex items-center justify-center">
                            <Plus className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Item 3: Knit */}
                    <div className="rounded-xl bg-[#11161d] border border-white/5 p-2 flex flex-col justify-between">
                      <div className="w-full h-20 sm:h-24 rounded-lg bg-gradient-to-b from-[#18252e] via-[#131c22] to-[#0c1216] relative overflow-hidden flex items-center justify-center p-2">
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md text-[8px] font-mono text-cyan-300 border border-cyan-400/20">
                          ★
                        </span>
                        {/* Minimalist sweater silhouette */}
                        <div className="w-12 h-14 bg-gradient-to-b from-cyan-600/20 to-slate-800/20 rounded-t-xl border-t border-x border-white/20 flex flex-col items-center pt-1.5">
                          <div className="w-5 h-3 rounded-full border border-white/30" />
                          <div className="w-8 h-0.5 bg-white/15 mt-2" />
                        </div>
                      </div>
                      <div className="mt-2 space-y-1.5">
                        <div className="h-2.5 w-20 sm:w-24 bg-white/85 rounded" />
                        <div className="h-2 w-14 sm:w-16 bg-white/30 rounded" />
                        <div className="flex items-center justify-between pt-1">
                          <div className="h-2.5 w-10 bg-primary/90 rounded" />
                          <span className="w-4 h-4 rounded-full bg-white/10 text-white flex items-center justify-center">
                            <Plus className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Footer Strip Skeleton */}
                  <div className="mt-1.5 pt-2 border-t border-b border-white/5 pb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <div className="h-1.5 w-28 sm:w-36 bg-white/30 rounded" />
                    </div>
                    <div className="h-1.5 w-14 bg-white/20 rounded hidden sm:block" />
                  </div>
                </div>
              </div>

              {/* Main Primary Phone Card (Smaller & shifted more to the left) */}
              <div className="relative -left-3 sm:-left-12 lg:-left-20 top-6 sm:top-12 lg:top-16 w-[175px] sm:w-[220px] lg:w-[245px] h-[320px] sm:h-[390px] lg:h-[440px] bg-[#1a2126] rounded-[1.8rem] sm:rounded-[2.2rem] p-2 sm:p-2.5 border border-white/15 phone-card-1 z-30 shadow-[0_25px_60px_rgba(0,0,0,0.95)] animate-float">
                {/* Inner Screen */}
                <div className="w-full h-full rounded-[1.8rem] bg-[#101418] p-2.5 sm:p-3 flex flex-col gap-2 overflow-hidden border border-white/5">
                  {/* Dynamic Island */}
                  <div className="w-14 h-3 bg-black rounded-full mx-auto mb-0.5 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1e252d]" />
                  </div>

                  {/* Top Featured Artwork Card */}
                  <div className="w-full h-24 sm:h-28 rounded-xl overflow-hidden relative border border-white/10 bg-gradient-to-tr from-[#14362a] via-[#1f5c40] to-[#599357] p-2 flex flex-col justify-between shadow-inner">
                    <div className="flex justify-between items-start">
                      <span className="px-1.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-[8px] text-white/90 font-mono">
                        FEATURED
                      </span>
                      <span className="w-3.5 h-3.5 rounded-full bg-black/30 flex items-center justify-center text-white text-[9px]">
                        ★
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-emerald-300/40 border border-white/30 flex items-center justify-center text-[9px]">
                        🌱
                      </div>
                      <div>
                        <div className="h-2 w-14 bg-white/90 rounded" />
                        <div className="h-1.5 w-8 bg-white/50 rounded mt-1" />
                      </div>
                    </div>
                  </div>

                  {/* Search / Quick pill */}
                  <div className="h-7 w-full bg-[#1b232a] rounded-full px-2 flex items-center justify-between border border-white/5">
                    <div className="flex items-center gap-1.5">
                      <Search className="w-2.5 h-2.5 text-white/40" />
                      <div className="h-1.5 w-14 bg-white/20 rounded" />
                    </div>
                    <div className="w-3.5 h-3.5 rounded-full bg-white/10" />
                  </div>

                  {/* Feed Card 1 */}
                  <div className="p-1.5 rounded-xl bg-[#231e21] border border-red-500/20 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-rose-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <Zap className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="h-2 w-16 bg-white/80 rounded" />
                      <div className="h-1.5 w-20 bg-white/30 rounded" />
                    </div>
                  </div>

                  {/* Feed Card 2 */}
                  <div className="p-1.5 rounded-xl bg-[#16222c] border border-cyan-500/20 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
                      <Compass className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="h-2 w-18 bg-white/80 rounded" />
                      <div className="h-1.5 w-14 bg-white/30 rounded" />
                    </div>
                  </div>

                  {/* Bottom Nav Pill in Phone */}
                  <div className="mt-auto h-8 bg-[#1a2128]/80 backdrop-blur-md rounded-full px-3 flex items-center justify-between border border-white/10">
                    <Home className="w-3 h-3 text-primary" />
                    <LayoutGrid className="w-3 h-3 text-white/40" />
                    <Bell className="w-3 h-3 text-white/40" />
                    <User className="w-3 h-3 text-white/40" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

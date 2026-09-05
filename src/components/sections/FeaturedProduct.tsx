"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  Blocks,
  Network,
  MapPin,
  PackageCheck,
  Repeat,
  Timer,
  User,
  ChefHat,
  Bike,
  Phone,
  QrCode,
  Navigation,
  Check,
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Wifi,
  Battery,
  Bell,
  SlidersHorizontal,
  ExternalLink,
  MoreVertical,
  Box,
  Minus,
  Plus,
  Menu,
  ShoppingBag,
  Calendar,
  ChevronDown,
} from "lucide-react";

type AppId = "customer" | "kitchen" | "rider";

export function FeaturedProduct() {
  const [activeApp, setActiveApp] = useState<AppId>("customer");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const architectureTags = [
    { text: "Service-oriented Laravel 12 architecture", icon: <Blocks className="w-4 h-4 text-rose-400" /> },
    { text: "4 isolated API surfaces (Customer / Kitchen / Rider / Admin)", icon: <Network className="w-4 h-4 text-purple-400" /> },
    { text: "Haversine geo-distance pricing engine", icon: <MapPin className="w-4 h-4 text-emerald-400" /> },
    { text: "Mealbox reconciliation system", icon: <PackageCheck className="w-4 h-4 text-amber-400" /> },
    { text: "Auto-recurring subscription orders", icon: <Repeat className="w-4 h-4 text-blue-400" /> },
    { text: "Per-minute cron scheduler", icon: <Timer className="w-4 h-4 text-cyan-400" /> },
  ];

  // Photographic Dish in Terracotta Clay Earthenware Bowl
  interface PhotographicDishProps {
    src: string;
    alt: string;
    badge?: number;
    label: string;
  }

  const PhotographicDish = ({ src, alt, badge, label }: PhotographicDishProps) => (
    <div className="flex flex-col items-center group">
      {/* Dish container - clean presentation without artificial brown circles */}
      <div className="relative w-13 h-13 sm:w-15 sm:h-15 flex items-center justify-center transition-transform duration-200 hover:scale-105">
        <div className="relative w-full h-full drop-shadow-sm flex items-center justify-center">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 56px, 64px"
            className="object-contain"
            priority
          />
        </div>

        {/* Top right count badge (e.g. "4") */}
        {badge !== undefined && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#03543f] text-white text-[8.5px] font-mono font-bold flex items-center justify-center border-2 border-white shadow-xs z-10">
            {badge}
          </span>
        )}
      </div>

      {/* Authentic Bengali Green Price Pill */}
      <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#245e54] text-white text-[7.5px] sm:text-[8px] font-bold tracking-tight shadow-xs whitespace-nowrap">
        {label}
      </span>
    </div>
  );

  // Component for Customer App Phone Screen (Faithfully matching live app screenshot)
  const CustomerPhoneScreen = () => {
    const [mealType, setMealType] = useState<"lunch" | "dinner">("lunch");
    const [orderQty, setOrderQty] = useState(1);
    const [isOrdered, setIsOrdered] = useState(false);

    return (
      <div className="w-full h-full rounded-[2rem] bg-[#FDE5C7] text-slate-800 p-2 sm:p-2.5 flex flex-col justify-between border border-amber-900/15 select-none overflow-hidden font-sans">
        {/* Top Status & Brand Header */}
        <div>
          {/* Status Bar */}
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-700 px-1 pb-1">
            <span className="font-bold">12:48</span>
            <div className="w-14 h-3 bg-black rounded-full flex items-center justify-center px-1 gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <div className="w-1 h-1 rounded-full bg-cyan-400" />
            </div>
            <div className="flex items-center gap-1 text-[8px]">
              <Wifi className="w-2.5 h-2.5" />
              <Battery className="w-2.5 h-2.5 text-slate-700" />
            </div>
          </div>

          {/* Dalbhath Header Bar */}
          <div className="flex items-center justify-end py-1 px-1 bg-transparent border-b border-amber-900/10 mb-1">
            {/* Right Quick Actions (Matching screenshot) */}
            <div className="flex items-center gap-2 text-[9px] font-mono ml-auto">
              <div className="flex items-center gap-0.5 text-slate-700">
                <Box className="w-3 h-3 text-slate-600" />
                <span className="font-bold text-[8.5px]">4</span>
              </div>
              <span className="text-[#03543f] font-bold text-[9.5px]">৳80</span>
              <div className="relative">
                <Bell className="w-3 h-3 text-slate-700" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-600 text-white text-[6.5px] font-bold flex items-center justify-center">
                  3
                </span>
              </div>
            </div>
          </div>

          {/* Day & Date Banner */}
          <div className="flex items-center justify-between px-1 py-0.5">
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-black text-slate-900 tracking-tight">Sunday</span>
              <div className="flex items-center gap-0.5 ml-1 bg-amber-900/10 p-0.5 rounded-full">
                <button
                  type="button"
                  onClick={() => setMealType("lunch")}
                  className={`px-1.5 py-0.2 rounded-full text-[8px] font-bold transition-all ${
                    mealType === "lunch" ? "bg-white text-[#03543f] shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Lunch
                </button>
                <button
                  type="button"
                  onClick={() => setMealType("dinner")}
                  className={`px-1.5 py-0.2 rounded-full text-[8px] font-bold transition-all ${
                    mealType === "dinner" ? "bg-white text-[#03543f] shadow-xs" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Dinner
                </button>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#03543f] text-white text-[8px] font-bold shadow-xs">
              6th Sep
            </span>
          </div>
        </div>

        {/* Meal Card (Matching screenshot) */}
        <div className="bg-white rounded-2xl p-2 sm:p-2.5 shadow-sm border border-amber-200/60 flex flex-col justify-between flex-1 my-1">
          {/* Card Header */}
          <div className="flex items-center justify-between px-1 pb-1">
            <span className="font-bold text-xs text-slate-900 capitalize">{mealType}</span>
            <MoreVertical className="w-3.5 h-3.5 text-slate-400 cursor-pointer hover:text-slate-600" />
          </div>

          {/* 4 Dishes 2x2 Grid with Realistic Top-View Food Photography */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 justify-items-center my-0.5">
            {/* Bowl 1: Fish Curry */}
            <PhotographicDish
              src="/images/dishes/fish_curry_top.png"
              alt={mealType === "lunch" ? "Rui Fish Curry" : "Telapia Fish Curry"}
              badge={4}
              label={mealType === "lunch" ? "রুই কারি ৳60" : "তেলাপিয়া কারি ৳60"}
            />

            {/* Bowl 2: Veg / Shak */}
            <PhotographicDish
              src={mealType === "lunch" ? "/images/dishes/shak_veg_top.png" : "/images/dishes/mixed_veg_top.png"}
              alt={mealType === "lunch" ? "Shak / Sobji" : "Mixed Sobji"}
              label={mealType === "lunch" ? "শাক/সবজি ৳20" : "মিক্সড সবজি ৳20"}
            />

            {/* Bowl 3: Dal */}
            <PhotographicDish
              src="/images/dishes/yellow_dal_top.png"
              alt="Bengali Yellow Dal"
              label="ডাল ৳20"
            />

            {/* Bowl 4: Bhat */}
            <PhotographicDish
              src="/images/dishes/rice_top.png"
              alt="Steamed Rice with Salad"
              label="ভাত ৳20"
            />
          </div>

          {/* Pricing & Stepper Footer */}
          <div className="border-t border-slate-100 pt-1 flex flex-col items-center text-center">
            <div className="text-base sm:text-lg font-black text-[#03543f] leading-none">
              ৳120
            </div>
            <div className="text-[8px] text-slate-600 font-medium mt-0.5">
              Delivery Charge: ৳30
            </div>
            <div className="text-[7.5px] text-slate-400">
              {mealType === "lunch"
                ? "Delivery time: 12 pm - 2 pm, 6th Sep"
                : "Delivery time: 6 pm - 9 pm, 6th Sep"}
            </div>

            {/* Order Actions */}
            <div className="flex items-center justify-between w-full mt-1 px-2">
              {/* Stepper */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setOrderQty(Math.max(1, orderQty - 1))}
                  className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:scale-95"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-2.5 h-2.5" />
                </button>
                <span className="text-[11px] font-bold text-slate-800 font-mono w-3 text-center">
                  {orderQty}
                </span>
                <button
                  type="button"
                  onClick={() => setOrderQty(orderQty + 1)}
                  className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:scale-95"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-2.5 h-2.5" />
                </button>
              </div>

              {/* Slider Toggle */}
              <div className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setIsOrdered(!isOrdered)}
                  className={`w-10 h-5 rounded-full p-0.5 flex items-center transition-colors shadow-inner ${
                    isOrdered ? "bg-[#03543f] justify-end" : "bg-slate-200 justify-start"
                  }`}
                  aria-label="Toggle order"
                >
                  <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
                </button>
                <span className="text-[7px] text-slate-500 font-medium">
                  {isOrdered ? "Ordered ✓" : "Tap to order"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Visit App Button */}
        <div className="pt-1.5 border-t border-amber-900/10 flex flex-col gap-1">
          <a
            href="https://app.dalbhath.com/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-full py-1.5 px-3 rounded-xl bg-[#03543f] hover:bg-[#023b2c] text-white font-mono font-bold text-[10px] flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-950/20 hover:scale-[1.01] active:scale-[0.98]"
          >
            <span>Visit Customer App</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    );
  };

  // Component for Kitchen App Phone Screen (Faithfully matching 'To Cook & Pack' KDS screenshot with customer color palette)
  const KitchenPhoneScreen = () => (
    <div className="w-full h-full rounded-[2rem] bg-[#FDE5C7] text-slate-800 p-2 sm:p-2.5 flex flex-col justify-between border border-amber-900/15 select-none overflow-hidden font-sans">
      {/* Top Status & Dynamic Island */}
      <div>
        {/* Status Bar */}
        <div className="flex items-center justify-between text-[9px] font-mono text-slate-700 px-1 pb-1">
          <span className="font-bold">12:48</span>
          <div className="w-14 h-3 bg-black rounded-full flex items-center justify-center px-1 gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <div className="w-1 h-1 rounded-full bg-cyan-400" />
          </div>
          <div className="flex items-center gap-1 text-[8px]">
            <Wifi className="w-2.5 h-2.5" />
            <Battery className="w-2.5 h-2.5 text-slate-700" />
          </div>
        </div>

        {/* Kitchen Header Bar (Matching screenshot) */}
        <div className="flex items-center justify-between py-1 px-1 border-b border-amber-900/10 mb-1">
          <div className="p-0.5 rounded hover:bg-amber-900/10 cursor-pointer">
            <Menu className="w-3.5 h-3.5 text-slate-800" />
          </div>

          {/* Right quick status items */}
          <div className="flex items-center gap-2">
            <span className="text-[#03543f] font-mono font-black text-[9.5px]">৳17,961</span>

            {/* Bag Icon with count 29 */}
            <div className="relative flex items-center justify-center">
              <ShoppingBag className="w-3.5 h-3.5 text-slate-700" />
              <span className="absolute -top-1 -right-1.5 px-1 py-0.2 rounded-full bg-[#03543f] text-white text-[7px] font-mono font-bold leading-none">
                29
              </span>
            </div>

            {/* Bell Icon with badge 15 */}
            <div className="relative flex items-center justify-center">
              <Bell className="w-3.5 h-3.5 text-slate-700" />
              <span className="absolute -top-1 -right-1.5 w-3 h-3 rounded-full bg-red-600 text-white text-[6.5px] font-mono font-bold flex items-center justify-center leading-none">
                15
              </span>
            </div>

            {/* Kitchen Profile Avatar */}
            <div className="w-5 h-5 rounded-full bg-[#03543f]/10 border border-[#03543f]/30 flex items-center justify-center overflow-hidden shadow-2xs">
              <ChefHat className="w-3 h-3 text-[#03543f]" />
            </div>
          </div>
        </div>

        {/* Page Title & Date Bar */}
        <div className="flex items-center justify-between px-1 py-0.5 mb-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xs sm:text-[13px] font-black text-slate-900 tracking-tight">To Cook & Pack</span>
          </div>
          <div className="flex items-center gap-1 text-[8px] font-mono text-slate-600 font-semibold">
            <Calendar className="w-2.5 h-2.5 text-[#03543f]" />
            <span>Sep 6, 2026</span>
          </div>
        </div>

        {/* Main Card: To Cook & Pack Screen */}
        <div className="p-2 sm:p-2.5 rounded-2xl bg-white/95 border border-amber-900/10 shadow-xs flex flex-col gap-1.5">
          {/* Lunch Batch Dropdown Selector */}
          <div className="flex items-center justify-between pb-1 border-b border-amber-900/10">
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-900/5 border border-amber-900/10 text-slate-900 font-bold text-[9px] cursor-pointer hover:bg-amber-900/10">
              <ChevronDown className="w-2.5 h-2.5 text-[#03543f]" />
              <span>Lunch</span>
            </div>
            <span className="text-[7.5px] font-mono font-bold text-[#03543f] bg-[#03543f]/10 px-2 py-0.5 rounded-full border border-[#03543f]/20 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#03543f] animate-pulse" />
              Live KDS
            </span>
          </div>

          {/* Section: To Cook */}
          <div>
            <div className="text-[10px] font-black text-slate-900 tracking-tight mb-1 flex items-center justify-between">
              <span>To Cook</span>
              <span className="text-[7.5px] font-mono text-[#03543f] font-bold">146 portions queued</span>
            </div>

            {/* 4 Cook Items with increased quantities & clean top-down culinary images */}
            <div className="grid grid-cols-4 gap-1 justify-items-center">
              {/* Item 1: মুরগি ভুনা (28 portions) */}
              <div className="flex flex-col items-center">
                <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-transform hover:scale-105">
                  <Image
                    src="/images/dishes/chicken_bhuna_top.png"
                    alt="Murgi Bhuna"
                    fill
                    sizes="44px"
                    className="object-contain drop-shadow-2xs"
                  />
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 min-w-4 h-3.5 px-1 rounded-full bg-slate-900 text-white text-[7.5px] font-mono font-bold flex items-center justify-center border border-white shadow-xs z-10">
                    28
                  </span>
                </div>
                <span className="mt-1 text-[7.5px] font-bold text-slate-800 text-center leading-tight">
                  মুরগি ভুনা
                </span>
              </div>

              {/* Item 2: শাক/সবজি (34 portions) */}
              <div className="flex flex-col items-center">
                <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-transform hover:scale-105">
                  <Image
                    src="/images/dishes/shak_veg_top.png"
                    alt="Shak Sobji"
                    fill
                    sizes="44px"
                    className="object-contain drop-shadow-2xs"
                  />
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 min-w-4 h-3.5 px-1 rounded-full bg-slate-900 text-white text-[7.5px] font-mono font-bold flex items-center justify-center border border-white shadow-xs z-10">
                    34
                  </span>
                </div>
                <span className="mt-1 text-[7.5px] font-bold text-slate-800 text-center leading-tight">
                  শাক/সবজি
                </span>
              </div>

              {/* Item 3: ভাত (48 portions) */}
              <div className="flex flex-col items-center">
                <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-transform hover:scale-105">
                  <Image
                    src="/images/dishes/rice_top.png"
                    alt="Steamed Rice"
                    fill
                    sizes="44px"
                    className="object-contain drop-shadow-2xs"
                  />
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 min-w-4 h-3.5 px-1 rounded-full bg-slate-900 text-white text-[7.5px] font-mono font-bold flex items-center justify-center border border-white shadow-xs z-10">
                    48
                  </span>
                </div>
                <span className="mt-1 text-[7.5px] font-bold text-slate-800 text-center leading-tight">
                  ভাত
                </span>
              </div>

              {/* Item 4: ডাল (36 portions) */}
              <div className="flex flex-col items-center">
                <div className="relative w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center transition-transform hover:scale-105">
                  <Image
                    src="/images/dishes/yellow_dal_top.png"
                    alt="Yellow Dal"
                    fill
                    sizes="44px"
                    className="object-contain drop-shadow-2xs"
                  />
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 min-w-4 h-3.5 px-1 rounded-full bg-slate-900 text-white text-[7.5px] font-mono font-bold flex items-center justify-center border border-white shadow-xs z-10">
                    36
                  </span>
                </div>
                <span className="mt-1 text-[7.5px] font-bold text-slate-800 text-center leading-tight">
                  ডাল
                </span>
              </div>
            </div>
          </div>

          {/* Section: To Pack */}
          <div className="pt-1.5 border-t border-amber-900/10">
            <div className="text-[10px] font-black text-slate-900 tracking-tight mb-1 flex items-center justify-between">
              <span>To Pack</span>
              <span className="text-[7.5px] font-mono text-emerald-800 font-bold bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                Order #DP-104
              </span>
            </div>

            {/* Packing Details Container (Matching screenshot layout) */}
            <div className="p-1.5 rounded-xl bg-amber-950/[0.03] border border-amber-900/10 grid grid-cols-12 gap-1.5 items-center">
              {/* Left Column: 3 Mealbox Component breakdown rows */}
              <div className="col-span-6 space-y-1">
                {[1, 2, 3].map((boxIdx) => (
                  <div key={boxIdx} className="bg-white rounded-md p-1 border border-amber-900/10 shadow-2xs">
                    <div className="flex items-center gap-0.5 mb-0.5">
                      <span className="px-1 py-0.2 rounded bg-[#03543f] text-white text-[6.5px] font-bold flex items-center gap-0.5">
                        <Box className="w-1.5 h-1.5 text-emerald-300" />
                        <span>মুরগি ভুনা</span>
                      </span>
                      <span className="px-1 py-0.2 rounded bg-[#03543f] text-white text-[6.5px] font-bold">
                        শাক/সবজি
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <span className="px-1 py-0.2 rounded bg-[#03543f] text-white text-[6.5px] font-bold">
                        ভাত
                      </span>
                      <span className="px-1 py-0.2 rounded bg-[#03543f] text-white text-[6.5px] font-bold">
                        ডাল
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: Customer Order & Delivery info (Fake Person Name) */}
              <div className="col-span-6 flex flex-col justify-between h-full pl-1 text-[7.5px] text-slate-700 leading-tight">
                {/* Fake Customer Name */}
                <div className="flex items-center gap-1 font-bold text-slate-900 pb-0.5 border-b border-amber-900/10">
                  <User className="w-2.5 h-2.5 text-[#03543f] shrink-0" />
                  <span className="truncate">Farhan Ahmed</span>
                </div>

                {/* Box Count */}
                <div className="flex items-center gap-1 text-[#03543f] font-semibold py-0.5">
                  <Box className="w-2 h-2 shrink-0 text-[#03543f]" />
                  <span>3 meals (মিলবক্সে দিন)</span>
                </div>

                {/* Box Mark Code */}
                <div className="flex items-center gap-1 text-slate-800 font-mono font-bold py-0.5">
                  <span className="px-1 py-0.2 rounded bg-[#03543f]/15 text-[#03543f] font-black text-[7px]">
                    FA
                  </span>
                  <span className="text-slate-600 text-[6.5px]">(বক্সের উপর লিখুন)</span>
                </div>

                {/* Address */}
                <div className="flex items-start gap-1 text-slate-600 py-0.5">
                  <MapPin className="w-2 h-2 text-slate-400 shrink-0 mt-0.5" />
                  <span className="line-clamp-2 text-[6.5px] leading-tight">
                    House 457/A, Block J, Ismail Ave, Bashundhara R/A
                  </span>
                </div>

                {/* Kitchen Earnings */}
                <div className="flex items-center justify-between font-mono font-bold pt-0.5 border-t border-amber-900/10 text-[7px]">
                  <span className="text-[#03543f]">৳341</span>
                  <span className="text-slate-500 font-normal">(My earning)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Visit App Button */}
      <div className="pt-1.5 border-t border-amber-900/10 flex flex-col gap-1">
        <a
          href="https://kitchen.dalbhath.com/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-full py-1.5 px-3 rounded-xl bg-[#03543f] hover:bg-[#023b2c] text-white font-mono font-bold text-[10px] flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-950/20 hover:scale-[1.01] active:scale-[0.98]"
        >
          <span>Visit Kitchen KDS</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );

  // Component for Rider App Phone Screen (Faithfully matching 'To Deliver' screen with customer/kitchen color palette)
  const RiderPhoneScreen = () => {
    const [deliveries, setDeliveries] = useState([
      {
        id: "DEL-801",
        customer: "Tanvir Ahmed",
        phone: "+880 1712-445892",
        address: "House 42, Road 11, Gulshan-1",
        boxes: 2,
        moneyToCollect: 320,
        paymentType: "Cash on Delivery",
        status: "On the Way",
      },
      {
        id: "DEL-802",
        customer: "Samira Khan",
        phone: "+880 1845-992310",
        address: "Flat 5B, Concord Tower, Banani",
        boxes: 1,
        moneyToCollect: 0,
        paymentType: "Paid Online",
        status: "Pending",
      },
      {
        id: "DEL-803",
        customer: "Rafiqul Islam",
        phone: "+880 1911-338820",
        address: "Plot 18, Block D, Bashundhara R/A",
        boxes: 3,
        moneyToCollect: 480,
        paymentType: "Cash on Delivery",
        status: "Pending",
      },
    ]);

    const handleStatusChange = (id: string, newStatus: string) => {
      setDeliveries((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d))
      );
    };

    const getStatusStyle = (status: string) => {
      switch (status) {
        case "Delivered":
          return "bg-emerald-100 text-[#03543f] border-emerald-300";
        case "On the Way":
          return "bg-amber-100 text-amber-900 border-amber-300";
        default:
          return "bg-slate-100 text-slate-800 border-slate-300";
      }
    };

    return (
      <div className="w-full h-full rounded-[2rem] bg-[#FDE5C7] text-slate-800 p-2 sm:p-2.5 flex flex-col justify-between border border-amber-900/15 select-none overflow-hidden font-sans">
        {/* Top Status & Dynamic Island */}
        <div className="flex flex-col min-h-0">
          {/* Status Bar */}
          <div className="flex items-center justify-between text-[9px] font-mono text-slate-700 px-1 pb-1">
            <span className="font-bold">12:48</span>
            <div className="w-14 h-3 bg-black rounded-full flex items-center justify-center px-1 gap-1">
              <Navigation className="w-2 h-2 text-emerald-400 animate-pulse" />
              <div className="w-1 h-1 rounded-full bg-cyan-400" />
            </div>
            <div className="flex items-center gap-1 text-[8px]">
              <Wifi className="w-2.5 h-2.5" />
              <Battery className="w-2.5 h-2.5 text-slate-700" />
            </div>
          </div>

          {/* Rider Header Bar */}
          <div className="flex items-center justify-between py-1 px-1 border-b border-amber-900/10 mb-1">
            <div className="flex items-center gap-1.5">
              <div className="p-0.5 rounded hover:bg-amber-900/10 cursor-pointer">
                <Menu className="w-3.5 h-3.5 text-slate-800" />
              </div>
              <div className="flex items-center gap-1 font-mono text-[9px] font-bold text-slate-900">
                <Bike className="w-3.5 h-3.5 text-[#03543f]" />
                <span>Rider #09</span>
              </div>
            </div>

            {/* Right quick status items */}
            <div className="flex items-center gap-2">
              <span className="text-[#03543f] font-mono font-black text-[9.5px]">৳800</span>

              {/* Active Deliveries Bag */}
              <div className="relative flex items-center justify-center">
                <Box className="w-3.5 h-3.5 text-slate-700" />
                <span className="absolute -top-1 -right-1.5 px-1 py-0.2 rounded-full bg-[#03543f] text-white text-[7px] font-mono font-bold leading-none">
                  6
                </span>
              </div>

              {/* Bell Icon with badge */}
              <div className="relative flex items-center justify-center">
                <Bell className="w-3.5 h-3.5 text-slate-700" />
                <span className="absolute -top-1 -right-1.5 w-2.5 h-2.5 rounded-full bg-red-600 text-white text-[6.5px] font-mono font-bold flex items-center justify-center leading-none">
                  2
                </span>
              </div>
            </div>
          </div>

          {/* Page Title & Route Banner */}
          <div className="flex items-center justify-between px-1 py-0.5 mb-1">
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-[13px] font-black text-slate-900 tracking-tight">To Deliver</span>
              <span className="text-[7.5px] font-mono font-bold text-[#03543f] bg-[#03543f]/10 px-1.5 py-0.2 rounded-full border border-[#03543f]/20">
                3 Stops
              </span>
            </div>
            <div className="flex items-center gap-1 text-[8px] font-mono text-slate-600 font-semibold">
              <Calendar className="w-2.5 h-2.5 text-[#03543f]" />
              <span>Sep 6, 2026</span>
            </div>
          </div>

          {/* Deliveries List (Scrollable container) */}
          <div className="space-y-1.5 overflow-y-auto max-h-[300px] sm:max-h-[335px] pr-0.5 scrollbar-none">
            {deliveries.map((delivery) => {
              const isCollect = delivery.moneyToCollect > 0;
              return (
                <div
                  key={delivery.id}
                  className="p-2 rounded-xl bg-white/95 border border-amber-900/10 shadow-2xs flex flex-col gap-1 transition-all hover:border-[#03543f]/30"
                >
                  {/* Card Header: Customer Name + Delivery Status Dropdown */}
                  <div className="flex items-center justify-between gap-1 pb-1 border-b border-amber-900/10">
                    <div className="flex items-center gap-1 min-w-0">
                      <div className="w-4 h-4 rounded-full bg-[#03543f]/10 border border-[#03543f]/20 flex items-center justify-center shrink-0">
                        <User className="w-2.5 h-2.5 text-[#03543f]" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-bold text-[8.5px] text-slate-900 truncate leading-tight">
                          {delivery.customer}
                        </span>
                        <span className="text-[6.5px] font-mono text-slate-500">
                          {delivery.id}
                        </span>
                      </div>
                    </div>

                    {/* Delivery Status Dropdown */}
                    <div className="relative inline-flex items-center">
                      <select
                        value={delivery.status}
                        onChange={(e) => handleStatusChange(delivery.id, e.target.value)}
                        className={`appearance-none text-[7.5px] font-mono font-bold pl-1.5 pr-4 py-0.5 rounded-full border cursor-pointer transition-colors focus:outline-none focus:ring-1 focus:ring-[#03543f] ${getStatusStyle(
                          delivery.status
                        )}`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="On the Way">On the Way</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                      <ChevronDown className="w-2.5 h-2.5 pointer-events-none absolute right-1 text-slate-600" />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-1 text-[7.5px] text-slate-700 leading-tight">
                    <MapPin className="w-2.5 h-2.5 text-[#03543f] shrink-0 mt-0.5" />
                    <span className="truncate">{delivery.address}</span>
                  </div>

                  {/* Mealboxes & Money to Collect */}
                  <div className="flex items-center justify-between pt-0.5 border-t border-amber-900/10 text-[7.5px]">
                    {/* Number of mealboxes */}
                    <div className="flex items-center gap-1 font-bold text-[#03543f]">
                      <Box className="w-2.5 h-2.5 shrink-0" />
                      <span>
                        {delivery.boxes} {delivery.boxes === 1 ? "Mealbox" : "Mealboxes"}
                      </span>
                    </div>

                    {/* Money to Collect */}
                    <div className="font-mono font-bold flex items-center gap-1">
                      {isCollect ? (
                        <span className="text-amber-900 bg-amber-100 px-1.5 py-0.2 rounded border border-amber-300 text-[7px]">
                          Collect ৳{delivery.moneyToCollect}
                        </span>
                      ) : (
                        <span className="text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200 text-[7px]">
                          Paid Online
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Customer Phone Contact Bar */}
                  <div className="flex items-center justify-between pt-0.5 text-[7px] font-mono bg-amber-900/[0.03] px-1.5 py-0.5 rounded-lg border border-amber-900/5">
                    <span className="text-slate-600 flex items-center gap-1">
                      <Phone className="w-2 h-2 text-[#03543f]" />
                      {delivery.phone}
                    </span>
                    <a
                      href={`tel:${delivery.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#03543f] font-bold hover:underline flex items-center gap-0.5"
                    >
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Visit Rider App Button */}
        <div className="pt-1.5 border-t border-amber-900/10 flex flex-col gap-1">
          <a
            href="https://rider.dalbhath.com/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-full py-1.5 px-3 rounded-xl bg-[#03543f] hover:bg-[#023b2c] text-white font-mono font-bold text-[10px] flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-950/20 hover:scale-[1.01] active:scale-[0.98]"
          >
            <span>Visit Rider Fleet App</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    );
  };

  const apps: Array<{
    id: AppId;
    name: string;
    role: string;
    badge: string;
    url: string;
    icon: typeof User;
    accent: string;
    border: string;
    component: React.ReactNode;
  }> = [
    {
      id: "customer",
      name: "Customer",
      role: "Consumer Portal",
      badge: "Real-time Order & Mealbox Tracking",
      url: "https://app.dalbhath.com/",
      icon: User,
      accent: "#19A7CE",
      border: "border-primary/40",
      component: <CustomerPhoneScreen />,
    },
    {
      id: "kitchen",
      name: "Kitchen",
      role: "To Cook & Pack (KDS)",
      badge: "To Cook & Pack Dispatch",
      url: "https://kitchen.dalbhath.com/",
      icon: ChefHat,
      accent: "#03543f",
      border: "border-[#03543f]/50",
      component: <KitchenPhoneScreen />,
    },
    {
      id: "rider",
      name: "Rider",
      role: "To Deliver (Rider Fleet)",
      badge: "To Deliver & Mealbox Return",
      url: "https://rider.dalbhath.com/",
      icon: Bike,
      accent: "#03543f",
      border: "border-[#03543f]/50",
      component: <RiderPhoneScreen />,
    },
  ];

  const getStackStyle = (appId: AppId) => {
    const activeIndex = apps.findIndex((a) => a.id === activeApp);
    const index = apps.findIndex((a) => a.id === appId);
    const diff = (index - activeIndex + 3) % 3;

    if (diff === 0) {
      return {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        zIndex: 30,
        opacity: 1,
        filter: "brightness(100%)",
      };
    } else if (diff === 1) {
      return {
        x: isMobile ? 26 : 58,
        y: isMobile ? -10 : -16,
        rotate: isMobile ? 3.5 : 5.5,
        scale: isMobile ? 0.92 : 0.93,
        zIndex: 20,
        opacity: 0.82,
        filter: "brightness(80%)",
      };
    } else {
      return {
        x: isMobile ? -26 : -58,
        y: isMobile ? -16 : -22,
        rotate: isMobile ? -3.5 : -5.5,
        scale: isMobile ? 0.85 : 0.87,
        zIndex: 10,
        opacity: 0.65,
        filter: "brightness(65%)",
      };
    }
  };

  const handleNext = () => {
    setActiveApp((current) => {
      const idx = apps.findIndex((a) => a.id === current);
      return apps[(idx + 1) % apps.length].id;
    });
  };

  const handlePrev = () => {
    setActiveApp((current) => {
      const idx = apps.findIndex((a) => a.id === current);
      return apps[(idx - 1 + apps.length) % apps.length].id;
    });
  };

  const touchStartXRef = React.useRef<number | null>(null);
  const touchStartYRef = React.useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

    // Minimum swipe threshold of 35px and horizontal dominance
    if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY) * 0.75) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  return (
    <section className="py-16 sm:py-24 md:py-32 relative overflow-hidden bg-black border-t border-white/5" id="featured-product">
      {/* Background glow (Static) */}
      <div className="absolute left-1/4 top-1/3 w-[600px] h-[600px] bg-[radial-gradient(circle,_rgba(25,167,206,0.15)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
      <div className="absolute right-10 bottom-10 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(20,108,148,0.15)_0%,_transparent_70%)] blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-10 lg:p-14 bg-[#0e1217]/90 border border-primary/20 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(25,167,206,0.1)] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Column: Architecture Details */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="mb-4 sm:mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary shadow-[0_0_15px_rgba(25,167,206,0.15)]">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_6px_#19A7CE]" />
                <span className="font-mono text-xs font-semibold tracking-widest uppercase text-white/90">
                  Dalbhath.com Case Study
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-5 flex flex-col items-start gap-2.5">
                <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-white/80 tracking-tight">
                  Built by EpicodeIT
                </span>
                <span className="relative inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl bg-gradient-to-r from-primary/20 via-[#101923] to-[#090d12] border border-primary/40 shadow-[0_0_30px_rgba(25,167,206,0.25)] backdrop-blur-md">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary shrink-0 animate-pulse" />
                  <span className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-[#6ee7ff] to-primary">
                    Engineered, Not Templated
                  </span>
                </span>
              </h2>

              <p className="text-on-surface-variant text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8">
                A service-oriented Laravel 12 API powering real-time mealbox tracking, wallet payment splitting, and geo-distance delivery pricing across Dhaka — architected end-to-end by EpicodeIT.
              </p>

              {/* Architecture Tag Pills */}
              <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 lg:mb-0 w-full">
                {architectureTags.map((tag, i) => (
                  <span
                    key={i}
                    className="flex items-start sm:items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#090b0f] border border-white/5 font-mono text-xs sm:text-sm text-gray-300/90 tracking-wide max-w-full"
                  >
                    <span className="shrink-0 mt-0.5 sm:mt-0">{tag.icon}</span>
                    <span className="text-left leading-snug break-words">{tag.text}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Stacked Interactive Phone Mockup HUD */}
            <div className="lg:col-span-6 w-full relative flex flex-col items-center justify-center select-none mt-2 lg:mt-0">
              <div className="absolute w-80 h-80 rounded-full bg-primary/10 blur-[80px] pointer-events-none -translate-x-6" />

              {/* Tab Switcher (CSS selector 1) */}
              <div className="flex items-center justify-center p-1 rounded-2xl bg-[#080b0f] border border-white/10 mb-6 sm:mb-8 w-full max-w-[360px] shadow-2xl relative">
                {apps.map((app) => {
                  const isActive = activeApp === app.id;
                  const Icon = app.icon;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => setActiveApp(app.id)}
                      className={`relative flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs sm:text-sm font-mono font-bold transition-colors z-10 ${
                        isActive ? "text-[#020d18]" : "text-white/60 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeAppTabPill"
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary via-[#5ed4fd] to-secondary shadow-[0_0_20px_rgba(25,167,206,0.35)]"
                          transition={{ type: "spring", stiffness: 350, damping: 28 }}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{app.name}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Stacked Phone Mockups Showcase (CSS selector 2) */}
              <div
                className="relative w-full max-w-[380px] sm:max-w-[420px] h-[500px] sm:h-[550px] flex items-center justify-center touch-pan-y select-none"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {apps.map((app, index) => {
                  const activeIndex = apps.findIndex((a) => a.id === activeApp);
                  const diff = (index - activeIndex + 3) % 3;
                  const isFront = diff === 0;

                  return (
                    <motion.div
                      key={app.id}
                      animate={getStackStyle(app.id)}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 26,
                        mass: 0.8,
                      }}
                      drag={isFront ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.25}
                      onDragEnd={(_e, info) => {
                        if (info.offset.x < -40 || info.velocity.x < -180) {
                          handleNext();
                        } else if (info.offset.x > 40 || info.velocity.x > 180) {
                          handlePrev();
                        }
                      }}
                      whileHover={
                        !isFront
                          ? {
                              scale: diff === 1 ? (isMobile ? 0.94 : 0.96) : (isMobile ? 0.88 : 0.90),
                              filter: "brightness(95%)",
                              transition: { duration: 0.2 },
                            }
                          : undefined
                      }
                      whileDrag={isFront ? { scale: 1.02, cursor: "grabbing" } : undefined}
                      onClick={() => {
                        if (!isFront) {
                          setActiveApp(app.id);
                        }
                      }}
                      className={`absolute w-[245px] sm:w-[275px] h-[470px] sm:h-[515px] origin-bottom transition-shadow duration-300 ${
                        isFront ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                      }`}
                      style={{
                        perspective: 1200,
                      }}
                    >
                      {/* Phone Hardware Shell */}
                      <div
                        className={`w-full h-full rounded-[2.6rem] p-[9px] sm:p-[11px] bg-gradient-to-b from-[#2a323c] via-[#161c22] to-[#0d1014] border flex flex-col justify-between overflow-hidden relative ${
                          isFront
                            ? `${app.border} shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_35px_rgba(25,167,206,0.2)] ring-1 ring-white/15`
                            : "border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                        }`}
                      >
                        {/* Hardware Buttons Accents */}
                        <div className="absolute -left-[1px] top-24 w-[2px] h-8 bg-white/20 rounded-r" />
                        <div className="absolute -left-[1px] top-36 w-[2px] h-8 bg-white/20 rounded-r" />
                        <div className="absolute -right-[1px] top-28 w-[2px] h-11 bg-white/20 rounded-l" />

                        {/* OLED Screen Canvas */}
                        <div className="w-full h-full rounded-[2.1rem] bg-[#090c0f] border border-white/10 flex flex-col overflow-hidden relative">
                          {/* Screen Curved Glass Sheen */}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/[0.03] via-transparent to-transparent z-30 rounded-[2.1rem]" />

                          {/* App Screen UI */}
                          <div className="w-full h-full flex flex-col overflow-hidden">
                            {app.component}
                          </div>

                          {/* Dimming & Click Overlay for Background Cards */}
                          {!isFront && (
                            <div className="absolute inset-0 bg-black/40 hover:bg-black/15 transition-colors z-40 flex flex-col items-center justify-start pt-8 p-3">
                              <div className="px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white font-mono text-[9px] font-semibold shadow-lg flex items-center gap-1.5 opacity-90 hover:opacity-100">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                <span>Click to view {app.name}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Stack Switcher Footer Indicator */}
              <div className="mt-3 sm:mt-4 flex flex-col items-center gap-2 text-center">
                <div className="flex items-center gap-1.5">
                  {apps.map((app) => (
                    <button
                      key={app.id}
                      onClick={() => setActiveApp(app.id)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeApp === app.id ? "w-6 bg-primary" : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Switch to ${app.name} app mockup`}
                    />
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

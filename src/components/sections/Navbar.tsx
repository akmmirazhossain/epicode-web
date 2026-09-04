"use client";

import React, { useState, useEffect } from "react";
import { CloudflareImage } from "@/src/components/ui/cloudflare-image";
import { Button } from "@/src/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Transition background once user starts scrolling past threshold (60px)
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#services" },
    { label: "Tech Stack", href: "#tech" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#uniqueness" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        id="navbar"
        aria-label="Main Navigation"
        className={`fixed top-0 left-0 w-full z-50 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 ease-out ${
          isScrolled
            ? "bg-[#0F0F0F]/70 backdrop-blur-[16px] border-b border-white/10 shadow-lg shadow-black/40"
            : "bg-transparent border-b border-transparent shadow-none"
        }`}
      >
        <div className="flex justify-between items-center h-20 px-6 sm:px-8 max-w-7xl mx-auto">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group pointer-events-auto"
            aria-label="Epicode IT Home"
          >
            <CloudflareImage
              alt="Epicode IT"
              className="h-8 md:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDljrxUiJGZF_gBDfIyhFgxy2wBVwsnagIpWtx4Vk80-P3zllSuLoEpUiMZ_IFeZT2B3_9q3tEJ2QyVLeVO9LJRCrKoOxiF05bh0vKPxI2Po7hJHhb75bwTKhijaasRtOAyNsmyL4jFxekd6NJyB9L-7A8V2AocfwYQfy8vYQqHoRuOZnkRW2h-D_8hLZWe01QcCmnHbKy2AGhY_RYQzJXsOnc4TWLVjuJ_ZG-bJ6KR4fU-JHnLGtdNawPhjSRMiBpXmw"
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7 pointer-events-auto">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-on-surface hover:text-primary transition-colors font-medium text-sm tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action CTA */}
          <div className="hidden md:flex items-center gap-3 pointer-events-auto relative group">
            <Button
              variant="outline"
              size="default"
              className="cursor-default group-hover:bg-primary/10 group-hover:border-primary/50 group-hover:text-primary transition-all duration-300"
            >
              Get in Touch
            </Button>
            
            {/* Hover Dropdown Menu */}
            <div className="absolute top-full right-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-50">
              <div className="bg-[#0A0D10]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] p-2 flex flex-col gap-1 relative before:absolute before:-top-2 before:right-6 before:w-4 before:h-4 before:bg-[#0A0D10]/95 before:border-l before:border-t before:border-white/10 before:rotate-45">
                <a 
                  href="mailto:contact@epicodeit.com"
                  className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors relative z-10"
                >
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider mb-1">Email Us</span>
                  <span className="text-sm font-medium text-white/90">contact@epicodeit.com</span>
                </a>
                
                <div className="h-px w-full bg-white/5 my-0.5 relative z-10" />
                
                <a 
                  href="https://wa.me/8801700000000" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-[#25D366]/10 transition-colors relative z-10 group/wa"
                >
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider mb-1 group-hover/wa:text-[#25D366]/70 transition-colors">WhatsApp</span>
                  <span className="text-sm font-medium text-[#25D366]">+880 1700 000 000</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="lg:hidden text-white p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 pointer-events-auto"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              if (mobileMenuOpen) setMobileContactOpen(false);
            }}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0A0D10]/95 backdrop-blur-3xl border-b border-white/10 px-6 py-6 flex flex-col gap-4 shadow-2xl pointer-events-auto animate-in fade-in slide-in-from-top-4 duration-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/90 hover:text-primary transition-colors text-base font-medium py-2 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <Button
                variant="default"
                className="w-full justify-between items-center"
                onClick={() => setMobileContactOpen(!mobileContactOpen)}
              >
                <span>Get in Touch</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileContactOpen ? 'rotate-180' : ''}`} />
              </Button>
              
              {mobileContactOpen && (
                <div className="bg-[#0A0D10]/95 backdrop-blur-xl border border-white/10 rounded-xl p-2 flex flex-col gap-1 mt-1 animate-in fade-in slide-in-from-top-2 duration-300">
                  <a 
                    href="mailto:contact@epicodeit.com"
                    className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider mb-1">Email Us</span>
                    <span className="text-sm font-medium text-white/90">contact@epicodeit.com</span>
                  </a>
                  
                  <div className="h-px w-full bg-white/5 my-0.5" />
                  
                  <a 
                    href="https://wa.me/8801700000000" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-[#25D366]/10 transition-colors group/wa"
                  >
                    <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider mb-1 group-hover/wa:text-[#25D366]/70 transition-colors">WhatsApp</span>
                    <span className="text-sm font-medium text-[#25D366]">+880 1700 000 000</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

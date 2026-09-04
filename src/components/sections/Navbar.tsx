import React, { useState, useEffect } from "react";
import { CloudflareImage } from "@/src/components/ui/cloudflare-image";
import { Button } from "@/src/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          <div className="hidden md:flex items-center gap-3 pointer-events-auto">
            <Button
              variant="outline"
              size="default"
              onClick={() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="lg:hidden text-white p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 pointer-events-auto"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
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
            <div className="pt-2">
              <Button
                variant="default"
                className="w-full justify-center"
                onClick={() => {
                  setMobileMenuOpen(false);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Get in Touch
              </Button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

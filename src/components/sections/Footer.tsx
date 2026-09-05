"use client";

import React from "react";
import { Mail, Phone, Share2 } from "lucide-react";
import { CloudflareImage } from "@/src/components/ui/cloudflare-image";

export function Footer() {
  const [copied, setCopied] = React.useState(false);

  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Epicode IT - Code the Unimagined",
          text: "High-performance websites, mobile apps, and backend systems engineered for extreme velocity.",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share canceled", err);
      }
    } else if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <footer className="w-full py-12 sm:py-16 bg-[#050505] border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Col 1 & 2: Brand & About */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <a href="#" className="inline-block opacity-90 hover:opacity-100 transition-opacity">
            <CloudflareImage
              alt="Epicode IT"
              className="h-8 w-auto grayscale contrast-200 brightness-200"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcBa9ajtpjUgb5CPsmqHnKEW-UKQ5tLB75CLTN4mibtI_9nP7pchcT9b2aw3R8F2b5XLNIqvVB2BCB0i1sQ-hId3MZTm5Cg6fDefxduTjzzEukXF8eZYfJjHmwOhINuw8YDGwuqBrdqeTrdUuW34njccKUNmXlRjm26s24ubRdabZyv2X44jIheuT1mtPhtJYDoSHctlQgtkilAk2icZEtetJwuPzVxIgWDsmhZ_8Em8sA2hWQ9bikjeOTyvdlwOpd2g"
            />
          </a>
          <p className="text-on-surface-variant text-sm max-w-sm leading-relaxed">
            Architecting robust web, mobile, and cloud solutions. We translate complex technical requirements into elegant, scalable software.
          </p>
          <p className="text-white/40 text-sm mt-2">
            © {new Date().getFullYear()} Epicode IT. Code the Unimagined.
          </p>
        </div>

        {/* Col 3: Navigation */}
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-white tracking-wide mb-2 text-sm uppercase font-mono">
            Navigation
          </h4>
          <a href="#services" className="text-on-surface-variant hover:text-primary transition-colors text-sm w-fit">
            Services
          </a>
          <a href="#uniqueness" className="text-on-surface-variant hover:text-primary transition-colors text-sm w-fit">
            How We Work
          </a>
          <a href="#tech" className="text-on-surface-variant hover:text-primary transition-colors text-sm w-fit">
            Tech Stack
          </a>
          <a href="#projects" className="text-on-surface-variant hover:text-primary transition-colors text-sm w-fit">
            Projects
          </a>
          <a href="#featured-product" className="text-on-surface-variant hover:text-primary transition-colors text-sm w-fit">
            Our Product
          </a>
          <a href="#clients" className="text-on-surface-variant hover:text-primary transition-colors text-sm w-fit">
            Clients
          </a>
        </div>

        {/* Col 4: Connect */}
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-white tracking-wide mb-2 text-sm uppercase font-mono">
            Connect
          </h4>
          <a
            href="mailto:hi@epicodeit.com"
            className="text-on-surface-variant hover:text-primary transition-colors text-sm w-fit flex items-center gap-2"
          >
            <Mail className="w-4 h-4 text-primary" /> hi@epicodeit.com
          </a>
          <a
            href="tel:01673692997"
            className="text-on-surface-variant hover:text-primary transition-colors text-sm w-fit flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-primary" /> 0167 369 2997
          </a>

          <div className="flex items-center gap-3 mt-3">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share page"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary text-white/80 transition-all border border-white/10 cursor-pointer relative"
            >
              <Share2 className="w-4 h-4" />
            </button>
            {copied && (
              <span className="text-xs font-mono text-primary bg-primary/10 border border-primary/30 px-2 py-0.5 rounded-full animate-in fade-in duration-200">
                Copied!
              </span>
            )}
            <a
              href="https://www.facebook.com/EpiCodeIT"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary text-white/80 transition-all border border-white/10"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

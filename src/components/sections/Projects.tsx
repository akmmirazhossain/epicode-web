import React from "react";
import { ExternalLink, Wifi, ShoppingBag, Grid3X3 } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Mazeda Networks",
      domain: "mazeda.net",
      url: "https://mazeda.net",
      description:
        "Mazeda Networks is a fiber-optic ISP in Dhaka, Gazipur, and Tangail, offering home-to-corporate internet packages with 24x7 support and doorstep assistance.",
      tags: ["Next.js", "Strapi", "Mysql"],
      icon: <Wifi className="w-4 h-4 text-primary" />,
      mockup: (
        <div className="mt-6 w-full h-44 bg-[#0D0F14] rounded-t-xl border-x border-t border-white/10 flex flex-col overflow-hidden translate-y-3 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
          <div className="h-7 bg-[#14171F] border-b border-white/5 flex items-center px-3.5 gap-1.5 shrink-0">
            <div className="w-2 h-2 rounded-full bg-red-500/70" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
            <div className="w-2 h-2 rounded-full bg-green-500/70" />
            <span className="text-[10px] font-mono text-white/40 ml-2 tracking-wide truncate">
              mazeda.net
            </span>
          </div>
          <div className="flex-1 p-3.5 flex flex-col justify-between bg-gradient-to-b from-[#11141B] to-[#0A0C10]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-white/80 font-semibold">Optical Gigabit Fiber</span>
              </div>
              <span className="text-[9px] font-mono text-primary font-bold px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20">
                1 Gbps Link
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-1">
              <div className="rounded-md bg-white/5 border border-white/10 p-2 flex flex-col">
                <span className="text-[8px] font-mono text-white/50">Speed</span>
                <span className="text-xs font-bold text-white mt-0.5">100 Mbps</span>
                <span className="text-[8px] text-emerald-400 font-mono">Low Ping</span>
              </div>
              <div className="rounded-md bg-white/5 border border-primary/20 p-2 flex flex-col">
                <span className="text-[8px] font-mono text-white/50">Uptime</span>
                <span className="text-xs font-bold text-primary mt-0.5">99.98%</span>
                <span className="text-[8px] text-white/60 font-mono">Fiber Ring</span>
              </div>
              <div className="rounded-md bg-white/5 border border-white/10 p-2 flex flex-col">
                <span className="text-[8px] font-mono text-white/50">Coverage</span>
                <span className="text-xs font-bold text-white mt-0.5">3 Regions</span>
                <span className="text-[8px] text-white/60 font-mono">24/7 Care</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-white/40 pt-1 border-t border-white/5">
              <span>Backbone: Dhaka · Gazipur · Tangail</span>
              <span className="text-emerald-400 font-mono">Online</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Wolfon Style",
      domain: "wolfonstyle.com",
      url: "https://wolfonstyle.com",
      description:
        "Wolfon is a Bangladesh-based apparel manufacturer producing premium, durable clothing with strict quality standards, offering reliable, stylish garments at excellent value.",
      tags: ["Next.js", "Cloudflare", "Resend"],
      icon: <ShoppingBag className="w-4 h-4 text-primary" />,
      mockup: (
        <div className="mt-6 w-full h-44 bg-[#0D0F14] rounded-t-xl border-x border-t border-white/10 flex flex-col overflow-hidden translate-y-3 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
          <div className="h-7 bg-[#14171F] border-b border-white/5 flex items-center px-3.5 gap-1.5 shrink-0">
            <div className="w-2 h-2 rounded-full bg-red-500/70" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
            <div className="w-2 h-2 rounded-full bg-green-500/70" />
            <span className="text-[10px] font-mono text-white/40 ml-2 tracking-wide truncate">
              wolfonstyle.com
            </span>
          </div>
          <div className="flex-1 p-3.5 flex gap-3 bg-gradient-to-b from-[#11131A] to-[#0A0C10]">
            <div className="w-2/5 h-full rounded-lg bg-white/5 border border-white/10 flex flex-col items-center justify-center p-2 relative overflow-hidden group-hover:scale-105 transition-transform">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-1">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <span className="text-[9px] font-mono text-white/60 tracking-wider uppercase">New Drop</span>
              <span className="text-[10px] font-bold text-white mt-0.5">$89.00</span>
            </div>
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="px-1.5 py-0.5 text-[8px] font-mono rounded bg-primary/20 text-primary uppercase font-bold">
                    AW25 Drop
                  </span>
                  <span className="text-[9px] font-mono text-white/50">Streetwear</span>
                </div>
                <div className="h-2 w-4/5 bg-white/20 rounded mb-1" />
                <div className="h-1.5 w-3/5 bg-white/10 rounded" />
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <div className="flex gap-1">
                  {["S", "M", "L", "XL"].map((sz) => (
                    <span key={sz} className="text-[8px] font-mono px-1 py-0.5 rounded bg-white/5 text-white/60">
                      {sz}
                    </span>
                  ))}
                </div>
                <span className="text-[9px] font-mono text-emerald-400 font-semibold">In Stock</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Ceramic Gallery",
      domain: "ceramicgallery.com.bd",
      url: "https://ceramicgallery.com.bd",
      description:
        "Ceramic Gallery is a trusted importer and supplier of premium tiles and sanitary products, serving architects, developers, contractors, and homeowners with contemporary, reliable designs for residential and commercial spaces.",
      tags: ["Next.js", "Cloudflare", "Strapi"],
      icon: <Grid3X3 className="w-4 h-4 text-primary" />,
      mockup: (
        <div className="mt-6 w-full h-44 bg-[#0D0F14] rounded-t-xl border-x border-t border-white/10 flex flex-col overflow-hidden translate-y-3 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl">
          <div className="h-7 bg-[#14171F] border-b border-white/5 flex items-center px-3.5 gap-1.5 shrink-0">
            <div className="w-2 h-2 rounded-full bg-red-500/70" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/70" />
            <div className="w-2 h-2 rounded-full bg-green-500/70" />
            <span className="text-[10px] font-mono text-white/40 ml-2 tracking-wide truncate">
              ceramicgallery.com.bd
            </span>
          </div>
          <div className="flex-1 p-3.5 flex flex-col justify-between bg-gradient-to-b from-[#11141B] to-[#0A0C10]">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-white/70">Luxury Tile & Bathware</span>
              <span className="text-[9px] font-mono text-primary font-semibold">2,400+ Products</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-1">
              <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-[#1F2430] to-[#12151D] border border-white/10 p-1.5 flex flex-col justify-end">
                <span className="text-[8px] font-mono text-white/80 font-medium">Calacatta</span>
              </div>
              <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-[#252A38] to-[#131722] border border-primary/30 p-1.5 flex flex-col justify-end">
                <span className="text-[8px] font-mono text-primary font-medium">Onyx Noir</span>
              </div>
              <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-[#1C202B] to-[#10131B] border border-white/10 p-1.5 flex flex-col justify-end">
                <span className="text-[8px] font-mono text-white/80 font-medium">Travertine</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono text-white/40 pt-1 border-t border-white/5">
              <span>Showroom: Gulshan, Dhaka</span>
              <span className="text-white/70">Catalog v2.4</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-16 sm:py-24 md:py-32 relative bg-black text-white" id="projects">
      {/* Background atmospheric glows seamlessly continuing from Our Uniqueness (Static) */}
      <div className="absolute -left-20 -top-20 w-[650px] h-[650px] bg-[radial-gradient(circle,_rgba(25,167,206,0.22)_0%,_transparent_70%)] blur-[130px] pointer-events-none z-0" />
      <div className="absolute -left-10 top-16 w-[500px] h-[500px] bg-[radial-gradient(circle,_rgba(20,108,148,0.18)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[radial-gradient(circle,_rgba(25,167,206,0.12)_0%,_transparent_70%)] blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 sm:mb-14 md:mb-18">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">
              Our Projects
            </span>
          </h2>
        </div>

        {/* 3-column Grid on Desktop, Collapsing to Single Column on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {projects.map((project) => (
            <div
              key={project.domain}
              className="glass-panel rounded-3xl p-5 sm:p-7 md:p-8 flex flex-col justify-between group relative overflow-hidden border border-white/10 hover:border-primary/50 transition-all duration-500 min-h-[390px] sm:min-h-[440px]"
            >
              {/* Subtle hover gradient backdrop */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full justify-between">
                {/* Header & Meta */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="p-1 rounded-md bg-white/5 border border-white/10">
                          {project.icon}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-primary/80 hover:text-primary transition-colors"
                      >
                        <span>{project.domain}</span>
                        <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>

                  <p className="text-on-surface-variant text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech Tag Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Mockup Visual */}
                {project.mockup}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

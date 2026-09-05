import React from "react";
import Image from "next/image";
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
        <a
          href="https://mazeda.net"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full h-48 sm:h-52 bg-[#0D0F14] rounded-t-xl border-x border-t border-white/10 flex flex-col overflow-hidden translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl relative cursor-pointer group/mockup block"
          title="Visit mazeda.net"
        >
          <div className="h-7 bg-[#14171F] border-b border-white/5 flex items-center px-3.5 gap-1.5 shrink-0 z-10">
            <div className="w-2 h-2 rounded-full bg-red-500/80" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
            <div className="w-2 h-2 rounded-full bg-green-500/80" />
            <span className="text-[10px] font-mono text-white/50 ml-2 tracking-wide truncate flex items-center gap-1">
              <span className="text-emerald-400 font-semibold">https://</span>mazeda.net
            </span>
            <div className="ml-auto flex items-center gap-1 text-[10px] font-mono text-primary/70 group-hover/mockup:text-primary transition-colors">
              <span className="hidden sm:inline">Visit</span>
              <ExternalLink className="w-2.5 h-2.5 group-hover/mockup:translate-x-0.5 group-hover/mockup:-translate-y-0.5 transition-transform" />
            </div>
          </div>
          <div className="relative flex-1 w-full overflow-hidden bg-[#0A0D14]">
            <Image
              src="/images/mazeda_preview.jpg"
              alt="Mazeda Networks - Low Latency Gaming Screenshot"
              fill
              className="object-cover object-top transition-transform duration-700 group-hover/mockup:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-primary/0 group-hover/mockup:bg-primary/10 transition-colors pointer-events-none flex items-center justify-center">
              <span className="opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-300 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-sm border border-primary/40 text-xs font-mono text-white flex items-center gap-1.5 shadow-xl">
                <span>Visit mazeda.net</span>
                <ExternalLink className="w-3 h-3 text-primary" />
              </span>
            </div>
          </div>
        </a>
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
        <a
          href="https://wolfonstyle.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full h-48 sm:h-52 bg-[#0D0F14] rounded-t-xl border-x border-t border-white/10 flex flex-col overflow-hidden translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl relative cursor-pointer group/mockup block"
          title="Visit wolfonstyle.com"
        >
          <div className="h-7 bg-[#14171F] border-b border-white/5 flex items-center px-3.5 gap-1.5 shrink-0 z-10">
            <div className="w-2 h-2 rounded-full bg-red-500/80" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
            <div className="w-2 h-2 rounded-full bg-green-500/80" />
            <span className="text-[10px] font-mono text-white/50 ml-2 tracking-wide truncate flex items-center gap-1">
              <span className="text-emerald-400 font-semibold">https://</span>wolfonstyle.com
            </span>
            <div className="ml-auto flex items-center gap-1 text-[10px] font-mono text-primary/70 group-hover/mockup:text-primary transition-colors">
              <span className="hidden sm:inline">Visit</span>
              <ExternalLink className="w-2.5 h-2.5 group-hover/mockup:translate-x-0.5 group-hover/mockup:-translate-y-0.5 transition-transform" />
            </div>
          </div>
          <div className="relative flex-1 w-full overflow-hidden bg-[#0A0D14]">
            <Image
              src="/images/wolfon_preview.jpg"
              alt="Wolfon Style - Premium Apparel Manufacturing Screenshot"
              fill
              className="object-cover object-top transition-transform duration-700 group-hover/mockup:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-primary/0 group-hover/mockup:bg-primary/10 transition-colors pointer-events-none flex items-center justify-center">
              <span className="opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-300 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-sm border border-primary/40 text-xs font-mono text-white flex items-center gap-1.5 shadow-xl">
                <span>Visit wolfonstyle.com</span>
                <ExternalLink className="w-3 h-3 text-primary" />
              </span>
            </div>
          </div>
        </a>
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
        <a
          href="https://ceramicgallery.com.bd"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 w-full h-48 sm:h-52 bg-[#0D0F14] rounded-t-xl border-x border-t border-white/10 flex flex-col overflow-hidden translate-y-2 group-hover:translate-y-0 transition-transform duration-500 shadow-2xl relative cursor-pointer group/mockup block"
          title="Visit ceramicgallery.com.bd"
        >
          <div className="h-7 bg-[#14171F] border-b border-white/5 flex items-center px-3.5 gap-1.5 shrink-0 z-10">
            <div className="w-2 h-2 rounded-full bg-red-500/80" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
            <div className="w-2 h-2 rounded-full bg-green-500/80" />
            <span className="text-[10px] font-mono text-white/50 ml-2 tracking-wide truncate flex items-center gap-1">
              <span className="text-emerald-400 font-semibold">https://</span>ceramicgallery.com.bd
            </span>
            <div className="ml-auto flex items-center gap-1 text-[10px] font-mono text-primary/70 group-hover/mockup:text-primary transition-colors">
              <span className="hidden sm:inline">Visit</span>
              <ExternalLink className="w-2.5 h-2.5 group-hover/mockup:translate-x-0.5 group-hover/mockup:-translate-y-0.5 transition-transform" />
            </div>
          </div>
          <div className="relative flex-1 w-full overflow-hidden bg-[#0A0D14]">
            <Image
              src="/images/ceramic_gallery_preview.jpg"
              alt="Ceramic Gallery - The Art of Architectural Ceramics Screenshot"
              fill
              className="object-cover object-top transition-transform duration-700 group-hover/mockup:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
              priority
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-primary/0 group-hover/mockup:bg-primary/10 transition-colors pointer-events-none flex items-center justify-center">
              <span className="opacity-0 group-hover/mockup:opacity-100 transition-opacity duration-300 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-sm border border-primary/40 text-xs font-mono text-white flex items-center gap-1.5 shadow-xl">
                <span>Visit ceramicgallery.com.bd</span>
                <ExternalLink className="w-3 h-3 text-primary" />
              </span>
            </div>
          </div>
        </a>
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

import React from "react";
import { Globe2, Smartphone, Server, Layers } from "lucide-react";
import { Card } from "@/src/components/ui/card";

export function Services() {
  const services = [
    {
      title: "Web Development",
      icon: Globe2,
      description:
        "High-performance React, Vue, and Next.js applications tailored for complex user interfaces, lightning-fast rendering, and seamless experiences.",
    },
    {
      title: "Mobile Apps",
      icon: Smartphone,
      description:
        "Native-feeling iOS and Android applications built with React Native and Expo for maximum ecosystem reach, offline sync, and fluid performance.",
    },
    {
      title: "Backend Systems",
      icon: Server,
      description:
        "Robust APIs and distributed microservices utilizing Node.js, NestJS, and modern cloud architectures for uncompromised multi-region scalability.",
    },
    {
      title: "Solution Architecture",
      icon: Layers,
      description:
        "System design and technical strategy for complex products — from ecosystem audits to scalable infrastructure planning.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 md:py-32 relative" id="services">
      {/* Subtle Background Glows (Static) */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[radial-gradient(circle,_rgba(25,167,206,0.14)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />
      <div className="absolute -right-20 top-1/4 w-[480px] h-[480px] bg-[radial-gradient(circle,_rgba(20,108,148,0.16)_0%,_transparent_70%)] blur-[110px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 sm:mb-14 md:mb-18">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Core Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group flex flex-col hover:border-primary/50 relative overflow-hidden p-3.5 sm:p-6 lg:p-6"
              >
                <div className="flex flex-col gap-2.5 sm:gap-4 lg:gap-4">
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-primary group-hover:bg-primary/20 group-hover:scale-105 transition-all duration-300 shadow-inner shadow-white/5 shrink-0">
                    <Icon className="w-5 h-5 sm:w-7 sm:h-7" />
                  </div>

                  <h3 className="text-base sm:text-xl lg:text-lg xl:text-xl font-bold text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

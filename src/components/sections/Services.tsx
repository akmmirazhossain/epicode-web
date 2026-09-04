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
    <section className="py-28 md:py-36 relative" id="services">
      {/* Subtle Background Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[radial-gradient(circle,_rgba(25,167,206,0.12)_0%,_transparent_70%)] blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            Core Capabilities
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group flex flex-col hover:border-primary/50 relative overflow-hidden"
              >
                <div className="flex flex-col gap-5">
                  <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-primary group-hover:bg-primary/20 group-hover:scale-105 transition-all duration-300 shadow-inner shadow-white/5">
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">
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

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Navbar } from "@/src/components/sections/Navbar";
import { Hero } from "@/src/components/sections/Hero";
import { WhoWeBuildFor } from "@/src/components/sections/WhoWeBuildFor";
import { Services } from "@/src/components/sections/Services";
import { TechStack } from "@/src/components/sections/TechStack";
import { OurUniqueness } from "@/src/components/sections/OurUniqueness";
import { Projects } from "@/src/components/sections/Projects";
import { FeaturedProduct } from "@/src/components/sections/FeaturedProduct";
import { SocialProof } from "@/src/components/sections/SocialProof";
import { CTA } from "@/src/components/sections/CTA";
import { Footer } from "@/src/components/sections/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-on-surface flex flex-col selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhoWeBuildFor />
        <Services />
        <TechStack />
        <OurUniqueness />
        <Projects />
        <FeaturedProduct />
        <SocialProof />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

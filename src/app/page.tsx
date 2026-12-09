import { Hero } from "@/src/components/sections/Hero";
import { WhoWeBuildFor } from "@/src/components/sections/WhoWeBuildFor";
import { Services } from "@/src/components/sections/Services";
import { TechStack } from "@/src/components/sections/TechStack";
import { OurUniqueness } from "@/src/components/sections/OurUniqueness";
import { Projects } from "@/src/components/sections/Projects";
import { FeaturedProduct } from "@/src/components/sections/FeaturedProduct";
import { SocialProof } from "@/src/components/sections/SocialProof";
import { CTA } from "@/src/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeBuildFor />
      <Services />
      <TechStack />
      <Projects />
      <FeaturedProduct />
      {/* <OurUniqueness /> */}
      <SocialProof />
      <CTA />
    </>
  );
}

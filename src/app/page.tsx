import { Hero } from "@/components/sections/Hero";
import { Problems } from "@/components/sections/Problems";
import { Benefits } from "@/components/sections/Benefits";
import { Features } from "@/components/sections/Features";
import { Audiences } from "@/components/sections/Audiences";
import { Process } from "@/components/sections/Process";
import { SeoSection } from "@/components/sections/SeoSection";
import { Founders } from "@/components/sections/Founders";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Problems />
      <Benefits />
      <Features />
      <Audiences />
      <Process />
      <SeoSection />
      <Founders />
      <FAQ />
      <FinalCTA />
    </>
  );
}

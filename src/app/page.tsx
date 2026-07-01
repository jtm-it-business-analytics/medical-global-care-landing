import { Hero } from "@/components/sections/Hero";
import { SobreLaMarca } from "@/components/sections/SobreLaMarca";
import { Especialidades } from "@/components/sections/Especialidades";
import { PorQueElegirnos } from "@/components/sections/PorQueElegirnos";
import { SobraDraNieto } from "@/components/sections/SobraDraNieto";
import { CTAFinal } from "@/components/sections/CTAFinal";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <SobreLaMarca />
      <Especialidades />
      <PorQueElegirnos />
      <SobraDraNieto />
      <CTAFinal />
      <Footer />
    </main>
  );
}

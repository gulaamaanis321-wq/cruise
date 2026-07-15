import Hero from "@/components/Hero";
import MarqueeText from "@/components/MarqueeText";
import FleetPreview from "@/components/FleetPreview";
import WhyUs from "@/components/WhyUs";
import PaketPreview from "@/components/PaketPreview";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeText />
      <FleetPreview />
      <WhyUs />
      <PaketPreview />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}

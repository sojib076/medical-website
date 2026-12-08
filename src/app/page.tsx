import CTA from "@/components/sections/CTA";
import Doctors from "@/components/sections/Doctors";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import Process from "@/components/sections/Process";
import ServicesGrid from "@/components/sections/ServicesGrid";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import WhyUs from "@/components/sections/WhyUs";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesGrid limit={6} showLink />
      <WhyUs />
      <Process />
      <Doctors />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}

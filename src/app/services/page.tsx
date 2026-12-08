import type { Metadata } from "next";
import CTA from "@/components/sections/CTA";
import PageHeader from "@/components/sections/PageHeader";
import Pricing from "@/components/sections/Pricing";
import Process from "@/components/sections/Process";
import ServicesGrid from "@/components/sections/ServicesGrid";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Everwell's medical services, from general check-ups to specialist care.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumb="Services"
        title="Specialist care, all in one place"
        text="Eight departments, one connected team — so you never have to repeat your story."
      />
      <ServicesGrid />
      <Pricing />
      <Process />
      <CTA />
    </>
  );
}

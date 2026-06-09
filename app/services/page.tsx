import type { Metadata } from "next";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { clinicConfig } from "@/lib/clinicConfig";

export const metadata: Metadata = {
  title: "Services",
  description: "General consultation, dental care, skin treatment, orthopedic care, eye checkup, women’s health, child care, and diagnostics."
};

export default function ServicesPage() {
  return (
    <main>
      <AnimatedSection className="pt-14">
        <div className="container-x">
          <SectionHeading eyebrow="Clinic services" title="Book trusted care for every stage of health" text="Every service card is built with clear benefits and an appointment CTA for fast conversion." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {clinicConfig.services.map((service) => <ServiceCard service={service} key={service.title} />)}
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}

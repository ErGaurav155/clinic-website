import { Suspense } from "react";
import type { Metadata } from "next";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionHeading } from "@/components/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { clinicConfig } from "@/lib/clinicConfig";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: "Book a clinic appointment and get quick WhatsApp confirmation."
};

export default function AppointmentPage() {
  return (
    <main>
      <AnimatedSection className="pt-14">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading align="left" eyebrow="Appointment" title="Tell us what you need and we will confirm quickly" text="Your appointment details are sent to the clinic owner by email and opened in WhatsApp for instant confirmation." />
            <div className="mt-8 rounded-[8px] bg-[#102033] p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#25b7b4]">Clinic desk</p>
              <h2 className="mt-3 text-2xl font-bold">{clinicConfig.phoneNumber}</h2>
              <p className="mt-3 text-sm leading-7 text-white/70">{clinicConfig.address}</p>
            </div>
          </div>
          <Card>
            <CardContent>
              <Suspense><AppointmentForm /></Suspense>
            </CardContent>
          </Card>
        </div>
      </AnimatedSection>
    </main>
  );
}

import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CallButton, WhatsAppButton } from "@/components/CTAButtons";
import { GoogleMap } from "@/components/GoogleMap";
import { SectionHeading } from "@/components/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/forms/ContactForm";
import { clinicConfig } from "@/lib/clinicConfig";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the clinic, call, WhatsApp, check business hours, and view the location map."
};

export default function ContactPage() {
  return (
    <main>
      <AnimatedSection className="pt-14">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading align="left" eyebrow="Contact" title="Reach the clinic desk quickly" text="Call, WhatsApp, or send your requirement. The layout is built for fast lead capture from mobile traffic." />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row"><CallButton /><WhatsAppButton /></div>
            <div className="mt-8 grid gap-4">
              <Card><CardContent><MapPin className="mb-3 h-6 w-6 text-[#25b7b4]" /><p className="font-bold">{clinicConfig.address}</p></CardContent></Card>
              <Card><CardContent><Clock className="mb-3 h-6 w-6 text-[#25b7b4]" />{clinicConfig.businessHours.map((hour) => <p className="py-1 text-sm text-[#5d7088]" key={hour}>{hour}</p>)}</CardContent></Card>
            </div>
          </div>
          <Card><CardContent><ContactForm /></CardContent></Card>
        </div>
      </AnimatedSection>
      <AnimatedSection className="pt-0">
        <div className="container-x"><GoogleMap /></div>
      </AnimatedSection>
    </main>
  );
}

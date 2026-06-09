import type { Metadata } from "next";
import { BadgeCheck, Clock, MessageCircle } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { Card, CardContent } from "@/components/ui/card";
import { clinicConfig } from "@/lib/clinicConfig";

export const metadata: Metadata = {
  title: "Book Your Clinic Appointment Today",
  description: "Get expert consultation from trusted doctors. Quick appointment confirmation on WhatsApp."
};

export default function BookAppointmentLandingPage() {
  return (
    <main className="min-h-screen py-10 md:py-16">
      <div className="container-x grid min-h-[calc(100vh-160px)] items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#087c8f] shadow-sm">
            <MessageCircle className="h-4 w-4" />
            WhatsApp confirmation in minutes
          </div>
          <h1 className="max-w-3xl text-5xl font-bold tracking-normal text-[#102033] md:text-7xl">Book Your Clinic Appointment Today</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5d7088] md:text-xl">Get expert consultation from trusted doctors. Quick appointment confirmation on WhatsApp.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Trusted specialists", "Clear consultation fees", "Modern clinic near you"].map((item) => (
              <div className="rounded-[8px] bg-white p-4 shadow-lg" key={item}>
                <BadgeCheck className="mb-3 h-5 w-5 text-[#25b7b4]" />
                <p className="text-sm font-bold text-[#102033]">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 flex gap-2 text-sm font-semibold text-[#42566d]"><Clock className="h-5 w-5 text-[#25b7b4]" />{clinicConfig.businessHours[0]}</p>
        </div>
        <Card className="glass-panel">
          <CardContent>
            <h2 className="mb-2 text-2xl font-bold text-[#102033]">Get appointment confirmation</h2>
            <p className="mb-6 text-sm text-[#5d7088]">Submit your details and continue on WhatsApp.</p>
            <LeadForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

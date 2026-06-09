import type { Metadata } from "next";
import Image from "next/image";
import { Award, Microscope, ShieldCheck, Users } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { DoctorCard } from "@/components/DoctorCard";
import { SectionHeading } from "@/components/SectionHeading";
import { StatsCounter } from "@/components/StatsCounter";
import { Card, CardContent } from "@/components/ui/card";
import { clinicConfig } from "@/lib/clinicConfig";

export const metadata: Metadata = {
  title: "About",
  description: "Clinic story, mission, doctor team, equipment, facilities, trust stats, and certifications."
};

export default function AboutPage() {
  return (
    <main>
      <AnimatedSection className="pt-14">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="About clinic" title="A modern clinic built around clarity, comfort, and outcomes" text={`${clinicConfig.clinicName} combines specialist doctors, thoughtful patient communication, and modern facilities to make healthcare easier to access.`} />
          </div>
          <Image className="h-[440px] w-full rounded-[8px] object-cover shadow-2xl" width={900} height={700} src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=85" alt="Modern clinic facility" />
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-white">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Mission", text: "Make specialist healthcare easier, faster, and more reassuring for every patient." },
            { icon: Microscope, title: "Equipment", text: "Modern screening, dental, diagnostic, and procedure-ready facilities." },
            { icon: Award, title: "Certifications", text: "Placeholder area for NABH, ISO, doctor certificates, and local trust badges." }
          ].map((item) => {
            const Icon = item.icon;
            return <Card key={item.title}><CardContent><Icon className="mb-4 h-7 w-7 text-[#25b7b4]" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-[#5d7088]">{item.text}</p></CardContent></Card>;
          })}
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <div className="container-x">
          <StatsCounter />
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Doctor team" title="Experienced care across specialties" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clinicConfig.doctors.slice(0, 3).map((doctor) => <DoctorCard doctor={doctor} key={doctor.name} />)}
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <div className="container-x">
          <SectionHeading eyebrow="Facilities" title="Designed for high-trust consultations" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {clinicConfig.facilities.map((facility) => <Card key={facility}><CardContent><Users className="mb-4 h-6 w-6 text-[#25b7b4]" /><p className="font-bold">{facility}</p></CardContent></Card>)}
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}

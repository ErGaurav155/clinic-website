import { Suspense } from "react";
import Image from "next/image";
import { ArrowRight, BadgeCheck, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { CallButton, WhatsAppButton } from "@/components/CTAButtons";
import { FAQSection } from "@/components/FAQSection";
import { GoogleMap } from "@/components/GoogleMap";
import { HealthPackageCard } from "@/components/HealthPackageCard";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { StatsCounter } from "@/components/StatsCounter";
import { Testimonials } from "@/components/Testimonials";
import { Card, CardContent } from "@/components/ui/card";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { clinicConfig } from "@/lib/clinicConfig";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <section className="bg-[#102033] py-5 text-white">
        <div className="container-x flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-[#25b7b4]" />
            <p className="font-semibold">Need quick help? Call {clinicConfig.phoneNumber} or confirm on WhatsApp.</p>
          </div>
          <div className="flex gap-3"><CallButton /><WhatsAppButton /></div>
        </div>
      </section>
      <AnimatedSection>
        <div className="container-x">
          <SectionHeading eyebrow="Our services" title="Specialist care under one calm, modern roof" text="Built for dental, skin, IVF, orthopedic, eye, pediatric, diagnostic, and multi-speciality clinics." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {clinicConfig.services.map((service) => <ServiceCard service={service} key={service.title} />)}
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-white">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Why choose us" title="Designed to build confidence before the first visit" text="Every detail is optimized for trust, speed, and appointment conversion." />
            <div className="mt-8 grid gap-4">
              {["Senior specialists with clear care plans", "Transparent consultation fees and digital records", "Fast WhatsApp confirmation after every form", "Clean facilities, sterile protocols, and friendly staff"].map((item) => (
                <div className="flex gap-3 rounded-[8px] border border-[#d9e6ef] bg-[#f8fbff] p-4" key={item}>
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#25b7b4]" />
                  <p className="font-semibold text-[#42566d]">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <StatsCounter />
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <div className="container-x grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Card className="overflow-hidden">
            <Image className="h-[460px] w-full object-cover" width={700} height={800} src={clinicConfig.doctors[0].image} alt={clinicConfig.doctors[0].name} />
            <CardContent>
              <p className="text-sm font-bold text-[#087c8f]">Lead Doctor</p>
              <h3 className="mt-2 text-2xl font-bold">{clinicConfig.doctors[0].name}</h3>
              <p className="mt-2 text-[#5d7088]">{clinicConfig.doctors[0].qualification} • {clinicConfig.doctors[0].experience}</p>
            </CardContent>
          </Card>
          <div>
            <SectionHeading align="left" eyebrow="Facilities" title="Premium clinic experience with clinical-grade systems" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {clinicConfig.facilities.map((facility) => (
                <div className="rounded-[8px] border border-[#d9e6ef] bg-white p-5 shadow-sm" key={facility}>
                  <BadgeCheck className="mb-4 h-6 w-6 text-[#25b7b4]" />
                  <p className="font-bold text-[#102033]">{facility}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-white" id="appointment">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading align="left" eyebrow="Book appointment" title="Finish the request in under a minute" text="The clinic receives an email lead and the patient gets redirected to WhatsApp with a prefilled confirmation message." />
            <div className="mt-8 grid gap-4 text-sm text-[#5d7088]">
              <p className="flex gap-2"><Clock className="h-5 w-5 text-[#25b7b4]" />Average confirmation time: 10-20 minutes during business hours.</p>
              <p className="flex gap-2"><MapPin className="h-5 w-5 text-[#25b7b4]" />{clinicConfig.address}</p>
            </div>
          </div>
          <Card><CardContent><Suspense><AppointmentForm compact /></Suspense></CardContent></Card>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <div className="container-x">
          <SectionHeading eyebrow="Patient stories" title="A clinic patients remember for clarity and care" />
          <div className="mt-10"><Testimonials /></div>
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Treatment process" title="Simple, guided, and reassuring" />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {["Book slot", "Meet specialist", "Get care plan", "Follow up"].map((step, index) => (
              <Card key={step}><CardContent><p className="text-sm font-bold text-[#087c8f]">0{index + 1}</p><h3 className="mt-3 text-xl font-bold">{step}</h3><ArrowRight className="mt-5 h-5 w-5 text-[#25b7b4]" /></CardContent></Card>
            ))}
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <div className="container-x">
          <SectionHeading eyebrow="Health packages" title="Preventive care that is easy to say yes to" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {clinicConfig.healthPackages.map((item) => <HealthPackageCard item={item} key={item.title} />)}
          </div>
        </div>
      </AnimatedSection>
      <AnimatedSection className="bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="FAQ" title="Answers before patients call" />
          <div className="mt-10"><FAQSection /></div>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <div className="container-x">
          <SectionHeading eyebrow="Visit us" title={`Modern healthcare in ${clinicConfig.city}`} />
          <div className="mt-10"><GoogleMap /></div>
        </div>
      </AnimatedSection>
    </main>
  );
}

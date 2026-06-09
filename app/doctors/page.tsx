import type { Metadata } from "next";
import { AnimatedSection } from "@/components/AnimatedSection";
import { DoctorCard } from "@/components/DoctorCard";
import { SectionHeading } from "@/components/SectionHeading";
import { clinicConfig } from "@/lib/clinicConfig";

export const metadata: Metadata = {
  title: "Doctors",
  description: "Meet experienced specialists with qualifications, availability, consultation fee, and booking CTAs."
};

export default function DoctorsPage() {
  return (
    <main>
      <AnimatedSection className="pt-14">
        <div className="container-x">
          <SectionHeading eyebrow="Doctor team" title="Specialists patients can trust before they visit" text="Reusable doctor profiles with qualification, experience, specialization, availability, and consultation fee." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clinicConfig.doctors.map((doctor) => <DoctorCard doctor={doctor} key={doctor.name} />)}
          </div>
        </div>
      </AnimatedSection>
    </main>
  );
}
